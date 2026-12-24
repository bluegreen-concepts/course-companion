// Sends a web Response out through a Lambda response stream.

import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

export async function respond(response, responseStream, HttpResponseStream) {
  const out = HttpResponseStream.from(responseStream, {
    statusCode: response.status,
    headers: Object.fromEntries(response.headers),
  });
  if (response.body) {
    await pipeline(Readable.fromWeb(response.body), out);
  } else {
    // Lambda sends the status and headers with the first write. Without one, an
    // empty reply arrives as a plain 200, and browsers then block the chat.
    out.write("");
    out.end();
  }
}
