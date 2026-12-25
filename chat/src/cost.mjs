// What a message can cost at most, and what it did cost.

import { MAX_LOOKUP_BYTES, MAX_LOOKUPS } from "./pages.mjs";

// Haiku 5.5 charges about five times more once a prompt passes 100,000 tokens.
// We refuse to start if the size limits would ever allow that.
const LONG_PROMPT_TOKENS = 100_000;

// Our own pages are English text, at roughly 4 bytes a token. Counting 2 bytes a
// token leaves a wide margin. What visitors send could be anything, so it's
// counted at 1 byte a token, which text can't exceed.
//
// One question can take several calls: one for each lookup, then the answer.
// Every call sends everything again, plus what the lookups before it added.
function inputTokensPerCall(config, systemPrompt) {
  const overhead = 1500; // message wrappers and the tool description
  const first = Math.ceil(Buffer.byteLength(systemPrompt) / 2) + config.maxHistoryBytes + overhead;
  const added = config.maxOutputTokens + MAX_LOOKUP_BYTES / 2;
  return Array.from({ length: MAX_LOOKUPS + 1 }, (_, call) => first + call * added);
}

export function worstCaseMicros(config, systemPrompt) {
  const calls = inputTokensPerCall(config, systemPrompt);
  const longest = calls.at(-1);
  if (longest > LONG_PROMPT_TOKENS) {
    throw new Error(
      `A prompt could reach ${longest} tokens, past the ${LONG_PROMPT_TOKENS} where prices go up. ` +
        "Lower MAX_HISTORY_BYTES, or MAX_LOOKUPS or MAX_LOOKUP_BYTES in src/pages.mjs.",
    );
  }
  const { price } = config;
  const input = calls.reduce((sum, tokens) => sum + tokens, 0);
  return Math.ceil(input * Math.max(price.input, price.cacheWrite) + calls.length * config.maxOutputTokens * price.output);
}

export function actualMicros(config, usage) {
  const { price } = config;
  return Math.ceil(
    (usage.input_tokens ?? 0) * price.input +
      (usage.cache_creation_input_tokens ?? 0) * price.cacheWrite +
      (usage.cache_read_input_tokens ?? 0) * price.cacheRead +
      (usage.output_tokens ?? 0) * price.output,
  );
}
