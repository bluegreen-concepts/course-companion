// What a message can cost at most, and what it did cost.

// Haiku 5.5 charges about five times more once a prompt passes 100,000 tokens.
// We refuse to start if the size limits would ever allow that.
const LONG_PROMPT_TOKENS = 100_000;

// Our own pages are English text, at roughly 4 bytes a token. Counting 2 bytes a
// token leaves a wide margin. What visitors send could be anything, so it's
// counted at 1 byte a token, which text can't exceed.
export function maxInputTokens(config, systemPrompt) {
  const overhead = 500; // message wrappers
  return Math.ceil(Buffer.byteLength(systemPrompt) / 2) + config.maxHistoryBytes + overhead;
}

export function worstCaseMicros(config, systemPrompt) {
  const input = maxInputTokens(config, systemPrompt);
  if (input > LONG_PROMPT_TOKENS) {
    throw new Error(
      `A prompt could reach ${input} tokens, past the ${LONG_PROMPT_TOKENS} where prices go up. ` +
        "Lower MAX_HISTORY_BYTES or trim the pages the assistant reads.",
    );
  }
  const { price } = config;
  return Math.ceil(input * Math.max(price.input, price.cacheWrite) + config.maxOutputTokens * price.output);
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
