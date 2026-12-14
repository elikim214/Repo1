import { initialState } from './progress.js';

/**
 * Cloud save. When the app is hosted somewhere that offers per-person storage
 * (the Claude artifact runtime exposes it as `window.claude`), progress is
 * stored against the signed-in person, so it follows them between visits and
 * devices. Anywhere else `connectCloud` resolves null and the app keeps using
 * local storage only.
 */
const TIMEOUT_MS = 10000;
const withTimeout = (promise, ms = TIMEOUT_MS) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);

export async function connectCloud() {
  const runtime = typeof window !== 'undefined' ? window.claude : null;
  if (!runtime?.use) return null;
  try {
    const [db, user] = await withTimeout(Promise.all([runtime.use('db'), runtime.use('user')]), 20000);
    if (!db || !user) return null;
    const id = await withTimeout(user.id());
    if (!id) return null;
    const ref = db.doc(`data/users/${id}/progress`);
    return {
      /** Resolves the saved state, or null when nothing has been saved yet. Rejects if the answer cannot be trusted. */
      async load() {
        const snap = await withTimeout(ref.get());
        if (!snap.exists) {
          if (snap.metadata?.fromCache) throw new Error('offline');
          return null;
        }
        return JSON.parse(JSON.stringify(snap.data()));
      },
      save: (state) => withTimeout(ref.set(JSON.parse(JSON.stringify(state)))),
    };
  } catch {
    return null;
  }
}

const maxOf = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = Math.max(out[k] ?? 0, v ?? 0);
  return out;
};

/**
 * Combine progress saved in two places (this device and the cloud) without
 * losing anything earned in either: best stars, most XP, every achievement.
 */
export function mergeProgress(local, cloud) {
  if (!cloud) return local;
  const base = initialState();
  const a = { ...base, ...local };
  const b = { ...base, ...cloud };

  const lines = { ...a.lines };
  for (const [id, theirs] of Object.entries(b.lines ?? {})) {
    const mine = lines[id];
    if (!mine) lines[id] = theirs;
    else {
      const srs = !mine.srs ? theirs.srs : !theirs.srs ? mine.srs : (mine.srs.due >= theirs.srs.due ? mine.srs : theirs.srs);
      lines[id] = { stars: Math.max(mine.stars, theirs.stars), runs: Math.max(mine.runs ?? 0, theirs.runs ?? 0), srs: srs ?? null };
    }
  }

  const blitz = { ...a.blitz };
  for (const [id, theirs] of Object.entries(b.blitz ?? {})) {
    blitz[id] = { best: Math.max(blitz[id]?.best ?? 0, theirs.best ?? 0) };
  }

  const achievements = { ...b.achievements };
  for (const [id, at] of Object.entries(a.achievements ?? {})) achievements[id] = Math.min(at, achievements[id] ?? at);

  const later = (x, y, key) => ((x[key] ?? '') >= (y[key] ?? '') ? x : y);
  const sameDay = a.daily.day === b.daily.day;
  const daily = sameDay
    ? { day: a.daily.day, ...maxOf({ xp: a.daily.xp, stages: a.daily.stages, flawless: a.daily.flawless, reviews: a.daily.reviews }, { xp: b.daily.xp, stages: b.daily.stages, flawless: b.daily.flawless, reviews: b.daily.reviews }), done: [...new Set([...a.daily.done, ...b.daily.done])] }
    : later(a.daily, b.daily, 'day');
  const streak = a.streak.lastDay === b.streak.lastDay
    ? { lastDay: a.streak.lastDay, count: Math.max(a.streak.count, b.streak.count) }
    : later(a.streak, b.streak, 'lastDay');

  // This device's preferences win once it has been set up; a fresh device adopts the saved ones.
  const prefs = a.onboarded ? a : b;
  return {
    ...base,
    xp: Math.max(a.xp, b.xp),
    difficulty: prefs.difficulty,
    onboarded: a.onboarded || b.onboarded,
    settings: { ...base.settings, ...prefs.settings, unlockAll: !!(a.settings?.unlockAll || b.settings?.unlockAll) },
    lines,
    crowns: { ...b.crowns, ...a.crowns },
    blitz,
    lastCourse: a.lastCourse ?? b.lastCourse ?? null,
    streak,
    daily,
    achievements,
    stats: maxOf({ ...base.stats, ...a.stats }, b.stats),
  };
}
