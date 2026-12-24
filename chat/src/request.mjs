// Checks what the browser sent before anything is counted or paid for.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const bad = (reason) => ({ ok: false, reason });

export function readChatRequest(body, config) {
  if (typeof body !== "object" || body === null) return bad("bad_request");
  const { userId, messages } = body;
  if (typeof userId !== "string" || !UUID.test(userId)) return bad("bad_request");
  if (!Array.isArray(messages) || messages.length === 0 || messages.length % 2 === 0) return bad("bad_request");

  // Student, assistant, student, assistant ... ending with the student.
  let bytes = 0;
  const clean = [];
  for (const [i, message] of messages.entries()) {
    const role = i % 2 === 0 ? "user" : "assistant";
    if (message?.role !== role || typeof message.content !== "string") return bad("bad_request");
    const content = message.content.trim();
    if (!content) return bad("bad_request");
    if (role === "user" && content.length > config.maxMessageChars) return bad("message_too_long");
    bytes += Buffer.byteLength(content);
    clean.push({ role, content });
  }

  if ((clean.length + 1) / 2 > config.turnsPerChat) return bad("turn_limit");
  if (bytes > config.maxHistoryBytes) return bad(clean.length === 1 ? "message_too_long" : "turn_limit");
  return { ok: true, userId, messages: clean, turnsLeft: config.turnsPerChat - (clean.length + 1) / 2 };
}
