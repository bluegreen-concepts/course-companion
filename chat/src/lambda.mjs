// Connects the chat service to AWS Lambda response streaming.

import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";
import { loadConfig } from "./config.mjs";
import { createHandler } from "./handler.mjs";
import { loadSystemPrompt } from "./prompt.mjs";
import { createUsageStore } from "./usage-store.mjs";

const config = loadConfig();
const handle = createHandler({
  config,
  store: createUsageStore({ table: config.table }),
  anthropic: new AnthropicBedrock({ awsRegion: config.region }),
  systemPrompt: loadSystemPrompt(),
});

// `awslambda` is provided by the Lambda Node.js runtime.
export const handler = awslambda.streamifyResponse(async (event, responseStream) => {
  const { http, domainName } = event.requestContext;
  const body = event.body && event.isBase64Encoded ? Buffer.from(event.body, "base64") : event.body;
  const response = await handle(
    new Request(`https://${domainName}${event.rawPath}`, {
      method: http.method,
      headers: event.headers,
      body: http.method === "POST" ? (body ?? "") : undefined,
    }),
  );
  const out = awslambda.HttpResponseStream.from(responseStream, {
    statusCode: response.status,
    headers: Object.fromEntries(response.headers),
  });
  if (response.body) {
    await pipeline(Readable.fromWeb(response.body), out);
  } else {
    out.end();
  }
});
