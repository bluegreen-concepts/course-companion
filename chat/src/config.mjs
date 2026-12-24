// Every limit and price lives here. Override any of them with an environment
// variable of the same name; no code change needed.
//
// Money is counted in micro-dollars (millionths of a dollar) as whole numbers,
// so nothing is lost to rounding.

const DOLLAR = 1_000_000;

function number(env, name, fallback) {
  const raw = env[name];
  if (raw === undefined || raw === "") return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) throw new Error(`${name} must be a number, 0 or more`);
  return value;
}

export function loadConfig(env = process.env) {
  const config = {
    // Spending caps for everyone together. Set either to 0 to switch the chat off.
    globalDailyMicros: Math.floor(number(env, "GLOBAL_DAILY_USD", 2) * DOLLAR),
    globalWeeklyMicros: Math.floor(number(env, "GLOBAL_WEEKLY_USD", 5) * DOLLAR),

    // Limits for one student.
    userDailyMessages: number(env, "USER_DAILY_MESSAGES", 30),
    turnsPerChat: number(env, "TURNS_PER_CHAT", 10),

    // Size limits. Together they set the most one message can cost.
    maxMessageChars: number(env, "MAX_MESSAGE_CHARS", 4000),
    maxHistoryBytes: number(env, "MAX_HISTORY_BYTES", 40_000),
    maxOutputTokens: number(env, "MAX_OUTPUT_TOKENS", 2000),

    // The day starts at midnight here, and the week starts on Monday.
    timeZone: env.TIME_ZONE || "America/Denver",

    model: env.MODEL_ID || "us.anthropic.claude-haiku-5-5",
    region: env.AWS_REGION || "us-east-1",

    // US dollars per million tokens, which is the same as micro-dollars per token.
    // Update these whenever MODEL_ID changes, or the caps will count wrong.
    // Checked December 24, 2026: Claude Haiku 5.5, US cross-region.
    price: {
      input: number(env, "PRICE_INPUT", 0.11),
      cacheWrite: number(env, "PRICE_CACHE_WRITE", 0.1375),
      cacheRead: number(env, "PRICE_CACHE_READ", 0.011),
      output: number(env, "PRICE_OUTPUT", 0.55),
    },

    table: env.USAGE_TABLE || "",
    allowedOrigins: (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean),
  };
  new Intl.DateTimeFormat("en-US", { timeZone: config.timeZone }); // throws on a bad time zone
  return config;
}
