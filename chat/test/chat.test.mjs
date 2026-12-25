import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { PassThrough } from "node:stream";
import { after, beforeEach, test } from "node:test";
import { loadConfig } from "../src/config.mjs";
import { actualMicros, worstCaseMicros } from "../src/cost.mjs";
import { createHandler } from "../src/handler.mjs";
import { periods } from "../src/periods.mjs";
import { loadPages, MAX_LOOKUP_BYTES, openPages } from "../src/pages.mjs";
import { loadSystemPrompt } from "../src/prompt.mjs";
import { respond } from "../src/respond.mjs";
import { fakeModel, localStore } from "./helpers.mjs";

const ORIGIN = "https://course.example";
const quiet = { info() {}, error() {} };
const pages = loadPages();
const systemPrompt = loadSystemPrompt(pages);
let store;

beforeEach(async () => {
  store?.close();
  store = await localStore(); // fresh counters every test
});
after(() => store.close());

function setup(env = {}, model = fakeModel()) {
  const config = loadConfig({ ALLOWED_ORIGINS: ORIGIN, ...env });
  const handle = createHandler({ config, store, anthropic: model, systemPrompt, pages, log: quiet });
  const ask = (body, headers = {}) =>
    handle(
      new Request("https://chat.example/", {
        method: "POST",
        headers: { origin: ORIGIN, "content-type": "application/json", ...headers },
        body: typeof body === "string" ? body : JSON.stringify(body),
      }),
    );
  const { day, week } = periods(new Date(), config.timeZone);
  const totals = async () => ({ day: await store.used(`day#${day}`), week: await store.used(`week#${week}`) });
  const userUsed = (id) => store.used(`user#${id}#${day}`);
  return { config, model, handle, ask, totals, userUsed, worst: worstCaseMicros(config, systemPrompt) };
}

const question = (userId = randomUUID(), text = "What is a folder?") => ({
  userId,
  messages: [{ role: "user", content: text }],
});

const conversation = (turns) =>
  Array.from({ length: turns * 2 - 1 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "hi" }));

const events = async (response) => (await response.text()).trim().split("\n").map((line) => JSON.parse(line));
const refusal = async (response) => [response.status, (await response.json()).reason];

test("answers, and records the real cost instead of the set-aside amount", async () => {
  const { ask, totals, config, model } = setup();
  const got = await events(await ask(question()));
  assert.equal(got.filter((e) => e.type === "text").map((e) => e.text).join(""), "Hello there.");
  assert.deepEqual(got.at(-1), { type: "done", stop: "end_turn", turnsLeft: 9, messagesLeft: 29, lookups: 0 });
  const cost = actualMicros(config, { input_tokens: 20, cache_read_input_tokens: 25_000, output_tokens: 200 });
  assert.deepEqual(await totals(), { day: cost, week: cost });
  assert.equal(model.calls[0].system[0].cache_control.type, "ephemeral");
});

test("simultaneous messages can't go over the daily cap together", async () => {
  const { worst } = setup();
  // No answer finishes, and so gives budget back, until every message has been let in or refused.
  const allDecided = Promise.withResolvers();
  const model = fakeModel({ until: allDecided.promise });
  const chat = setup({ GLOBAL_DAILY_USD: String((worst * 3.5) / 1e6) }, model);
  const responses = await Promise.all(Array.from({ length: 40 }, () => chat.ask(question())));
  allDecided.resolve();
  assert.equal(responses.filter((r) => r.status === 200).length, 3);
  assert.equal(model.calls.length, 3);
  assert.ok((await chat.totals()).day <= chat.config.globalDailyMicros);
  await Promise.all(responses.map((r) => r.text()));
});

test("simultaneous messages can't go over the weekly cap, and refused ones give the day back", async () => {
  const { worst } = setup();
  const allDecided = Promise.withResolvers();
  const chat = setup({ GLOBAL_WEEKLY_USD: String((worst * 2.5) / 1e6) }, fakeModel({ until: allDecided.promise }));
  const responses = await Promise.all(Array.from({ length: 20 }, () => chat.ask(question())));
  allDecided.resolve();
  const ok = responses.filter((r) => r.status === 200);
  assert.equal(ok.length, 2);
  assert.deepEqual(await refusal(responses.find((r) => r.status !== 200)), [429, "global_weekly"]);
  await Promise.all(ok.map((r) => r.text()));
  const { day, week } = await chat.totals();
  assert.equal(day, week);
});

test("the real cost can never be more than the set-aside amount", () => {
  const { config, worst } = setup();
  const most = { cache_creation_input_tokens: Buffer.byteLength(systemPrompt) / 2 + config.maxHistoryBytes, output_tokens: config.maxOutputTokens };
  assert.ok(actualMicros(config, most) <= worst);
});

test("a cap of 0 switches the chat off", async () => {
  const { ask, model } = setup({ GLOBAL_DAILY_USD: "0" });
  assert.deepEqual(await refusal(await ask(question())), [429, "global_daily"]);
  assert.equal(model.calls.length, 0);
});

test("one student's daily limit holds under simultaneous messages, and doesn't affect others", async () => {
  const { ask } = setup({ USER_DAILY_MESSAGES: "5" });
  const me = randomUUID();
  const responses = await Promise.all(Array.from({ length: 12 }, () => ask(question(me))));
  assert.equal(responses.filter((r) => r.status === 200).length, 5);
  assert.deepEqual(await refusal(responses.find((r) => r.status !== 200)), [429, "user_daily"]);
  assert.equal((await ask(question())).status, 200);
});

test("a message refused by a global cap doesn't use up the student's own limit", async () => {
  const { ask, userUsed } = setup({ GLOBAL_DAILY_USD: "0" });
  const me = randomUUID();
  await ask(question(me));
  assert.equal(await userUsed(me), 0);
});

test("a conversation stops at the turn limit", async () => {
  const { ask, model } = setup({ TURNS_PER_CHAT: "3" });
  const last = await events(await ask({ userId: randomUUID(), messages: conversation(3) }));
  assert.equal(last.at(-1).turnsLeft, 0);
  assert.deepEqual(await refusal(await ask({ userId: randomUUID(), messages: conversation(4) })), [409, "turn_limit"]);
  assert.equal(model.calls.length, 1);
});

test("if the model turns the request down, nothing is counted", async () => {
  const { ask, totals, userUsed } = setup({}, fakeModel({ fail: "before" }));
  const me = randomUUID();
  assert.deepEqual(await events(await ask(question(me))), [{ type: "error", reason: "unavailable" }]);
  assert.deepEqual(await totals(), { day: 0, week: 0 });
  assert.equal(await userUsed(me), 0);
});

test("if an answer breaks partway, the full set-aside amount stays counted", async () => {
  const { ask, totals, worst } = setup({}, fakeModel({ fail: "partway" }));
  assert.equal((await events(await ask(question()))).at(-1).type, "error");
  assert.deepEqual(await totals(), { day: worst, week: worst });
});

test("closing the page mid-answer still records the cost", async () => {
  const { ask, totals, worst } = setup({}, fakeModel({ text: "a b c d e", pauseMs: 30 }));
  const reader = (await ask(question())).body.getReader();
  await reader.read();
  await reader.cancel();
  await new Promise((resolve) => setTimeout(resolve, 400));
  const { day } = await totals();
  assert.ok(day > 0 && day < worst);
});

test("if the counters can't be reached, the message isn't sent", async () => {
  const model = fakeModel();
  const config = loadConfig({ ALLOWED_ORIGINS: ORIGIN });
  const broken = { addWithin: async () => { throw new Error("down"); }, adjust: async () => {} };
  const handle = createHandler({ config, store: broken, anthropic: model, systemPrompt, pages, log: quiet });
  const response = await handle(
    new Request("https://chat.example/", { method: "POST", headers: { origin: ORIGIN }, body: JSON.stringify(question()) }),
  );
  assert.deepEqual(await refusal(response), [503, "unavailable"]);
  assert.equal(model.calls.length, 0);
});

test("bad requests are refused before anything is counted", async () => {
  const { ask, totals, model } = setup();
  const id = randomUUID();
  const cases = [
    ["not json", 400],
    ["null", 400],
    [{ userId: "me", messages: conversation(1) }, 400],
    [{ userId: id, messages: [] }, 400],
    [{ userId: id, messages: [{ role: "assistant", content: "hi" }] }, 400],
    [{ userId: id, messages: [{ role: "system", content: "hi" }] }, 400],
    [{ userId: id, messages: [{ role: "user", content: [{ type: "image" }] }] }, 400],
    [{ userId: id, messages: [{ role: "user", content: "   " }] }, 400],
    [question(id, "x".repeat(4001)), 413],
  ];
  for (const [body, status] of cases) assert.equal((await ask(body)).status, status, JSON.stringify(body).slice(0, 80));
  assert.equal((await ask(question(), { origin: "https://elsewhere.example" })).status, 403);
  assert.deepEqual(await totals(), { day: 0, week: 0 });
  assert.equal(model.calls.length, 0);
});

test("days and weeks follow the course's time zone, and weeks start on Monday", () => {
  const sundayNight = new Date("2027-02-01T03:00:00Z"); // still Sunday, January 31 in New York
  assert.deepEqual(periods(sundayNight, "America/New_York"), { day: "2027-01-31", week: "2027-01-25" });
  assert.deepEqual(periods(sundayNight, "UTC"), { day: "2027-02-01", week: "2027-02-01" });
});

test("refuses to start if prompts could reach the higher price", () => {
  assert.throws(() => setup({ MAX_HISTORY_BYTES: "90000" }), /prices go up/);
});

test("the assistant can open every page, with links it can pass on", () => {
  for (const { address, text } of pages) {
    assert.ok(systemPrompt.includes(`- ${address} `), address);
    assert.ok(openPages(pages, { addresses: [address] }).includes(text), `${address} is too long to open`);
    assert.doesNotMatch(text, /\]\(\.\.?\//); // no leftover ../page.md links
    assert.doesNotMatch(text, /^import /m);
  }
});

test("opens the pages it asks for, then answers, and counts every call", async () => {
  const model = fakeModel({ lookups: [["/setup/mac/"], ["/troubleshooting/"]] });
  const { ask, totals, config } = setup({}, model);
  const got = await events(await ask(question()));
  assert.equal(got.at(-1).lookups, 2);
  assert.equal(got.filter((e) => e.type === "text").map((e) => e.text).join(""), "Hello there.");
  const [, assistant, result] = model.calls[1].messages;
  assert.equal(result.content[0].tool_use_id, assistant.content[0].id);
  assert.match(result.content[0].content, /<page address="\/setup\/mac\/"/);
  const lookup = actualMicros(config, { input_tokens: 20, cache_read_input_tokens: 2_000, output_tokens: 50 });
  const answer = actualMicros(config, { input_tokens: 20, cache_read_input_tokens: 25_000, output_tokens: 200 });
  assert.equal((await totals()).day, lookup * 2 + answer);
});

test("it has to answer after two lookups", async () => {
  const model = fakeModel({ lookups: [["/"], ["/"], ["/"], ["/"]] });
  const got = await events(await setup({}, model).ask(question()));
  assert.equal(got.at(-1).stop, "end_turn");
  assert.deepEqual(model.calls.map((call) => call.tool_choice.type), ["auto", "auto", "none"]);
});

test("a lookup can't return too much, or anything but pages", () => {
  const big = ["/a/", "/b/", "/c/"].map((address) => ({ address, title: "Big", text: "x".repeat(10_000) }));
  const text = openPages(big, { addresses: big.map((page) => page.address) });
  assert.ok(Buffer.byteLength(text) < MAX_LOOKUP_BYTES + 200);
  assert.match(text, /\/c\/ didn't fit/);
  for (const input of [undefined, {}, { addresses: "x" }, { addresses: [] }]) assert.match(openPages(pages, input), /Give a list/);
  assert.match(openPages(pages, { addresses: ["../../etc/passwd", null] }), /no page at/);
});

test("Lambda sends the status and headers even when a reply is empty, as browsers' permission checks are", async () => {
  // Like the real runtime, this only sends them just before the first write.
  const sent = [];
  const HttpResponseStream = {
    from(stream, prelude) {
      const write = stream.write.bind(stream);
      stream.write = (...args) => {
        if (sent.length === 0) sent.push(prelude);
        return write(...args);
      };
      return stream;
    },
  };
  const { handle } = setup();
  const preflight = await handle(new Request("https://chat.example/", { method: "OPTIONS", headers: { origin: ORIGIN } }));
  await respond(preflight, new PassThrough(), HttpResponseStream);
  assert.equal(sent[0]?.statusCode, 204);
  assert.equal(sent[0].headers["access-control-allow-origin"], ORIGIN);
});
