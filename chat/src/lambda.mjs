// Connects the chat service to AWS Lambda response streaming.

import AnthropicBedrock from "@anthropic-ai/bedrock-sdk";
import { loadConfig } from "./config.mjs";
import { createHandler } from "./handler.mjs";
import { loadPages } from "./pages.mjs";
import { loadSystemPrompt } from "./prompt.mjs";
import { respond } from "./respond.mjs";
import { createUsageStore } from "./usage-store.mjs";

const pages = loadPages();
const config = loadConfig();
const handle = createHandler({
  config,
  store: createUsageStore({ table: config.table }),
  anthropic: new AnthropicBedrock({ awsRegion: config.region }),
  systemPrompt: loadSystemPrompt(pages),
  pages,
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
  await respond(response, responseStream, awslambda.HttpResponseStream);
});
