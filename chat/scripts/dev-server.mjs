// Runs the chat on your own computer: npm run dev
// By default a stand-in answers, which is free and needs no AWS account.
// CHAT_REAL_MODEL=1 npm run dev uses Claude on Bedrock with your AWS sign-in, and costs money.
// Either way the usage counters are temporary and reset when you stop it.

import { createServer } from "node:http";
import { Readable } from "node:stream";
import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";
import { loadConfig } from "../src/config.mjs";
import { createHandler } from "../src/handler.mjs";
import { loadPages } from "../src/pages.mjs";
import { loadSystemPrompt } from "../src/prompt.mjs";
import { fakeModel, localStore } from "../test/helpers.mjs";

const port = Number(process.env.PORT || 8787);
const pages = loadPages();
const config = loadConfig({ ALLOWED_ORIGINS: "http://localhost:4321", ...process.env });
const demoAnswer = `This is the **stand-in assistant**, so you can try the page for free.

1. Open the [Windows setup](/setup/windows/) guide.
2. Paste this into Claude:

\`\`\`
Explain what a folder is in one sentence.
\`\`\`

You asked a good question. Here's a link that should not work: [bad](javascript:alert(1)).`;

const handle = createHandler({
  config,
  store: await localStore(),
  anthropic: process.env.CHAT_REAL_MODEL
    ? new AnthropicBedrock({ awsRegion: config.region })
    : fakeModel({ text: demoAnswer, pauseMs: 25 }),
  systemPrompt: loadSystemPrompt(pages),
  pages,
});

createServer(async (req, res) => {
  const response = await handle(
    new Request(`http://localhost:${port}${req.url}`, {
      method: req.method,
      headers: req.headers,
      body: req.method === "POST" ? Readable.toWeb(req) : undefined,
      duplex: "half",
    }),
  );
  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (response.body) Readable.fromWeb(response.body).pipe(res);
  else res.end();
}).listen(port, () => console.log(`Chat service on http://localhost:${port}`));
