// Decides whether a message may go to the model, and keeps the running totals.
//
// Before a message is sent we set aside the most it could cost. If that doesn't
// fit under the daily and weekly caps, the message isn't sent. Afterwards we
// swap the set-aside amount for the real cost. If anything crashes in between,
// the larger amount stays counted, so mistakes can only make the chat stop early.

import { periods } from "./periods.mjs";

export async function reserve({ store, config, userId, micros, now = new Date() }) {
  const { day, week } = periods(now, config.timeZone);
  const userKey = `user#${userId}#${day}`;
  const dayKey = `day#${day}`;
  const weekKey = `week#${week}`;

  const used = await store.addWithin(userKey, 1, config.userDailyMessages, 3);
  if (used === null) return { ok: false, reason: "user_daily" };

  if ((await store.addWithin(dayKey, micros, config.globalDailyMicros, 60)) === null) {
    await store.adjust(userKey, -1);
    return { ok: false, reason: "global_daily" };
  }
  if ((await store.addWithin(weekKey, micros, config.globalWeeklyMicros, 180)) === null) {
    await store.adjust(dayKey, -micros);
    await store.adjust(userKey, -1);
    return { ok: false, reason: "global_weekly" };
  }

  return {
    ok: true,
    messagesLeft: config.userDailyMessages - used,
    // Swap the set-aside amount for what the message really cost.
    async settle(actual) {
      await store.adjust(dayKey, actual - micros);
      await store.adjust(weekKey, actual - micros);
    },
    // The model never ran: give everything back, including the student's message.
    async release() {
      await store.adjust(dayKey, -micros);
      await store.adjust(weekKey, -micros);
      await store.adjust(userKey, -1);
    },
  };
}
