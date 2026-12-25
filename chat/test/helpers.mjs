import { once } from "node:events";
import { CreateTableCommand, DynamoDBClient, waitUntilTableExists } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";
import dynalite from "dynalite";
import { createUsageStore } from "../src/usage-store.mjs";

// A local stand-in for DynamoDB, so tests run the real update conditions with no AWS account.
export async function localStore() {
  const server = dynalite({ createTableMs: 0 });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const client = new DynamoDBClient({
    endpoint: `http://127.0.0.1:${server.address().port}`,
    region: "us-east-1",
    credentials: { accessKeyId: "local", secretAccessKey: "local" },
  });
  const table = "usage";
  await client.send(
    new CreateTableCommand({
      TableName: table,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: [{ AttributeName: "pk", AttributeType: "S" }],
      KeySchema: [{ AttributeName: "pk", KeyType: "HASH" }],
    }),
  );
  await waitUntilTableExists({ client, maxWaitTime: 10, minDelay: 0.05, maxDelay: 0.1 }, { TableName: table });
  const db = DynamoDBDocumentClient.from(client);
  return {
    ...createUsageStore({ table, client }),
    used: async (pk) => (await db.send(new GetCommand({ TableName: table, Key: { pk } }))).Item?.used ?? 0,
    close: () => {
      client.destroy();
      server.close();
    },
  };
}

// Stands in for Claude. `lookups` is the pages it opens, one list per lookup, before it answers. `usage` is what it reports; `fail` throws before or partway through. `until` is a promise it waits for before answering.
export function fakeModel({ text = "Hello there.", lookups = [], usage, fail, pauseMs = 0, until } = {}) {
  const calls = [];
  return {
    calls,
    messages: {
      stream(params) {
        // Copied, because the real one is sent before the conversation grows.
        calls.push({ ...params, messages: [...params.messages] });
        const addresses = params.tool_choice.type === "auto" && lookups[calls.length - 1];
        if (addresses) {
          return {
            async *[Symbol.asyncIterator]() {
              yield { type: "message_start" };
            },
            finalMessage: async () => ({
              stop_reason: "tool_use",
              content: [{ type: "tool_use", id: `call-${calls.length}`, name: "open_pages", input: { addresses } }],
              usage: usage ?? { input_tokens: 20, cache_read_input_tokens: 2_000, output_tokens: 50 },
            }),
          };
        }
        return {
          async *[Symbol.asyncIterator]() {
            if (fail === "before") throw Object.assign(new Error("slow down"), { status: 429 });
            await until;
            for (const word of text.split(/(?<= )/)) {
              if (pauseMs) await new Promise((resolve) => setTimeout(resolve, pauseMs));
              yield { type: "content_block_delta", delta: { type: "text_delta", text: word } };
              if (fail === "partway") throw new Error("connection lost");
            }
          },
          finalMessage: async () => ({
            stop_reason: "end_turn",
            content: [{ type: "text", text }],
            usage: usage ?? { input_tokens: 20, cache_read_input_tokens: 25_000, output_tokens: 200 },
          }),
        };
      },
    },
  };
}
