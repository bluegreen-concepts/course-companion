// Asks the deployed chat one real question, to prove the whole path works. Costs well under a cent.
//   CHAT_URL=https://... ORIGIN=https://... node scripts/smoke.mjs

import { randomUUID } from "node:crypto";

const { CHAT_URL, ORIGIN } = process.env;
const response = await fetch(CHAT_URL, {
  method: "POST",
  headers: { origin: ORIGIN, "content-type": "application/json" },
  body: JSON.stringify({
    userId: randomUUID(),
    messages: [{ role: "user", content: "I'm on Windows. Which page do I follow to set up my computer?" }],
  }),
});
const body = await response.text();
if (response.status === 429) {
  console.log(`Deployed. A spending cap is reached or set to 0, so no question was asked: ${body}`);
  process.exit(0);
}
if (!response.ok) throw new Error(`HTTP ${response.status}: ${body}`);

const events = body.trim().split("\n").map((line) => JSON.parse(line));
const answer = events.filter((e) => e.type === "text").map((e) => e.text).join("");
console.log(answer);
if (events.at(-1).type !== "done") throw new Error(`The answer didn't finish: ${JSON.stringify(events.at(-1))}`);
if (!answer.includes("/setup/windows/")) throw new Error("The answer doesn't link to the Windows setup page");
