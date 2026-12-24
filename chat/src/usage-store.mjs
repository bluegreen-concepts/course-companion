// The counters behind every limit, in one DynamoDB table (partition key: pk).
//
// Each check and its increase happen in a single DynamoDB update, so
// simultaneous messages can't slip past a cap together.

import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const DAY_SECONDS = 86_400;

export function createUsageStore({ table, client = new DynamoDBClient({}) }) {
  const db = DynamoDBDocumentClient.from(client);

  // Adds `amount` only if the total stays at or under `cap`. Returns the new total, or null if refused.
  async function addWithin(pk, amount, cap, keepDays) {
    if (amount > cap) return null;
    try {
      const result = await db.send(
        new UpdateCommand({
          TableName: table,
          Key: { pk },
          UpdateExpression: "SET expires = if_not_exists(expires, :expires) ADD used :amount",
          ConditionExpression: "attribute_not_exists(used) OR used <= :room",
          ExpressionAttributeValues: {
            ":amount": amount,
            ":room": cap - amount,
            ":expires": Math.floor(Date.now() / 1000) + keepDays * DAY_SECONDS,
          },
          ReturnValues: "UPDATED_NEW",
        }),
      );
      return result.Attributes.used;
    } catch (error) {
      if (error.name === "ConditionalCheckFailedException") return null;
      throw error;
    }
  }

  async function adjust(pk, amount) {
    if (amount === 0) return;
    await db.send(
      new UpdateCommand({
        TableName: table,
        Key: { pk },
        UpdateExpression: "ADD used :amount",
        ExpressionAttributeValues: { ":amount": amount },
      }),
    );
  }

  return { addWithin, adjust };
}
