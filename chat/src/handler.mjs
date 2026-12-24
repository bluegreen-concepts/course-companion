// The chat service: takes a web Request, returns a web Response.
//
// Answers stream back one JSON object per line:
//   {"type":"text","text":"..."}                          a piece of the answer
//   {"type":"done","turnsLeft":9,"messagesLeft":29,...}   finished
//   {"type":"error","reason":"..."}                       it broke partway
// Anything refused up front is a plain JSON error with a "reason".
//
// Nothing a student writes is stored or logged here.

import { actualMicros, worstCaseMicros } from "./cost.mjs";
import { reserve } from "./limits.mjs";
import { readChatRequest } from "./request.mjs";

const STATUS = {
  bad_request: 400,
  message_too_long: 413,
  turn_limit: 409,
  user_daily: 429,
  global_daily: 429,
  global_weekly: 429,
  unavailable: 503,
};

export function createHandler({ config, store, anthropic, systemPrompt, log = console }) {
  const worstCase = worstCaseMicros(config, systemPrompt);
  const maxBodyBytes = config.maxHistoryBytes * 2 + 10_000;

  return async function handle(request) {
    const origin = request.headers.get("origin");
    const allowed = origin !== null && config.allowedOrigins.includes(origin);
    const headers = {
      vary: "Origin",
      "cache-control": "no-store",
      ...(allowed && { "access-control-allow-origin": origin }),
    };
    const refuse = (reason) => Response.json({ reason }, { status: STATUS[reason], headers });

    if (!allowed) return new Response(null, { status: 403, headers });
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          "access-control-allow-methods": "POST",
          "access-control-allow-headers": "content-type",
          "access-control-max-age": "86400",
        },
      });
    }
    if (request.method !== "POST") return new Response(null, { status: 405, headers });

    let parsed;
    try {
      const text = await request.text();
      if (text.length > maxBodyBytes) return refuse("message_too_long");
      parsed = readChatRequest(JSON.parse(text), config);
    } catch {
      return refuse("bad_request");
    }
    if (!parsed.ok) return refuse(parsed.reason);

    let hold;
    try {
      hold = await reserve({ store, config, userId: parsed.userId, micros: worstCase });
    } catch (error) {
      // Can't count it, so don't send it.
      log.error("usage store failed", error.name);
      return refuse("unavailable");
    }
    if (!hold.ok) return refuse(hold.reason);

    return new Response(answer(parsed, hold), {
      headers: { ...headers, "content-type": "application/x-ndjson; charset=utf-8" },
    });
  };

  function answer(parsed, hold) {
    const encoder = new TextEncoder();
    let open = true;
    return new ReadableStream({
      async start(controller) {
        // If the student closes the page, keep going so the cost is still recorded.
        const send = (event) => {
          if (open) controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        };
        let started = false;
        try {
          const stream = anthropic.messages.stream(
            {
              model: config.model,
              max_tokens: config.maxOutputTokens,
              output_config: { effort: "low" },
              system: [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }],
              messages: parsed.messages,
            },
            // A retry could be billed twice while we count it once.
            { maxRetries: 0, timeout: 60_000 },
          );
          for await (const event of stream) {
            started = true;
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              send({ type: "text", text: event.delta.text });
            }
          }
          const message = await stream.finalMessage();
          const cost = actualMicros(config, message.usage);
          log.info(JSON.stringify({ event: "answered", stop: message.stop_reason, micros: cost }));
          // If this fails the larger amount stays counted, and the student still has their answer.
          await hold.settle(cost).catch(() => log.error("settle failed"));
          send({
            type: "done",
            stop: message.stop_reason,
            turnsLeft: parsed.turnsLeft,
            messagesLeft: hold.messagesLeft,
          });
        } catch (error) {
          log.error("answer failed", error.name, error.status ?? "");
          // An error status means the model turned the request down before running,
          // so it cost nothing. Anything else might have been billed: keep it counted.
          if (!started && error.status >= 400) {
            await hold.release().catch(() => log.error("release failed"));
          }
          send({ type: "error", reason: "unavailable" });
        }
        if (open) controller.close();
      },
      cancel() {
        open = false;
      },
    });
  }
}
