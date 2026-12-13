/**
 * Player progress. State changes only through events passed to `reduce`,
 * which is pure: the same state + event always gives the same result.
 */
export const STORAGE_KEY = 'gambit-quest:v1';
export const DAY = 86400000;
export const STAGES = ['learn', 'drill', 'test'];
export const SRS_STEPS = [1, 3, 7, 14, 30, 60];

export const DIFFICULTIES = {
  beginner: { label: 'Beginner', blurb: 'Full explanations, hints offered after one slip, 3 lives in tests.', lives: 3, hintAfter: 1, xp: 1, deep: false, blitzSeconds: 8 },
  club: { label: 'Club player', blurb: "Adds master's insights. Fewer hints, 2 lives in tests.", lives: 2, hintAfter: 2, xp: 1.25, deep: true, blitzSeconds: 5 },
  master: { label: 'Aspiring master', blurb: 'Every insight, minimal help, 1 life in tests.', lives: 1, hintAfter: 3, xp: 1.5, deep: true, blitzSeconds: 3 },
};

/** Codes that open every quest. Checked on the device, so treat them as a convenience, not as security. */
const UNLOCK_CODES = ['CHECKMATE'];
export const isUnlockCode = (code) => UNLOCK_CODES.includes(String(code ?? '').trim().toUpperCase());

const BASE_XP = { learn: 20, drill: 35, test: 60, review: 25 };
const GAUNTLET_XP = 150;
const BLITZ_XP = 200;

export const initialState = () => ({
  v: 1,
  xp: 0,
  difficulty: 'beginner',
  onboarded: false,
  settings: { voice: true, sfx: true, rate: 1, voiceURI: null, unlockAll: false },
  lines: {},
  crowns: {},
  blitz: {},
  lastCourse: null,
  streak: { count: 0, lastDay: null },
  daily: { day: null, xp: 0, stages: 0, flawless: 0, reviews: 0, done: [] },
  achievements: {},
  stats: { stages: 0, flawless: 0, reviews: 0, mistakes: 0, gauntlets: 0, blitzes: 0, questsDone: 0 },
});

export const dayOf = (now) => {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/* ---------- levels ---------- */
export const levelFromXp = (xp) => Math.floor(Math.sqrt(xp / 40)) + 1;
export const xpForLevel = (level) => 40 * (level - 1) ** 2;
const RANKS = [[18, 'King', '♚'], [13, 'Queen', '♛'], [9, 'Rook', '♜'], [6, 'Bishop', '♝'], [3, 'Knight', '♞'], [1, 'Pawn', '♟']];
export function rankFor(level) {
  const [, title, icon] = RANKS.find(([min]) => level >= min);
  return { title, icon };
}
export function levelProgress(xp) {
  const level = levelFromXp(xp);
  const floor = xpForLevel(level);
  const ceil = xpForLevel(level + 1);
  return { level, floor, ceil, pct: (xp - floor) / (ceil - floor), ...rankFor(level) };
}

/* ---------- course progress ---------- */
export const lineStars = (state, lineId) => state.lines[lineId]?.stars ?? 0;
export const courseStars = (state, course) => course.lines.reduce((n, l) => n + lineStars(state, l.id), 0);
export const courseComplete = (state, course) => course.lines.every((l) => lineStars(state, l.id) >= 3);
export function courseUnlocked(state, course, courses) {
  if (state.settings.unlockAll) return true;
  return course.requires.every((id) => {
    const req = courses.find((c) => c.id === id);
    return !req || courseComplete(state, req);
  });
}
export const stageUnlocked = (state, lineId, stage) => lineStars(state, lineId) >= STAGES.indexOf(stage);

/**
 * The next thing the player should do. Stays inside `courseId` (the quest
 * being played) while it has unfinished lines, moving on to the line after
 * `afterLineId`; only then falls back to the campaign order.
 */
export function nextStep(state, courses, { courseId = null, afterLineId = null } = {}) {
  const todo = (course) => courseUnlocked(state, course, courses) && !courseComplete(state, course);
  const current = courses.find((c) => c.id === courseId);
  const ordered = current && todo(current) ? [current, ...courses.filter((c) => c !== current)] : courses;
  for (const course of ordered) {
    if (!todo(course)) continue;
    const start = course === current ? course.lines.findIndex((l) => l.id === afterLineId) + 1 : 0;
    const rotated = [...course.lines.slice(start), ...course.lines.slice(0, start)];
    const line = rotated.find((l) => lineStars(state, l.id) < 3);
    return { course, line, stage: STAGES[lineStars(state, line.id)] };
  }
  return null;
}

export function dueReviews(state, courses, now) {
  const due = [];
  for (const course of courses) {
    for (const line of course.lines) {
      const srs = state.lines[line.id]?.srs;
      if (srs && srs.due <= now) due.push({ courseId: course.id, lineId: line.id, due: srs.due });
    }
  }
  return due.sort((a, b) => a.due - b.due);
}

/* ---------- daily quests ---------- */
const QUEST_POOL = [
  { id: 'stages2', text: 'Complete 2 stages', xp: 30, goal: 2, value: (d) => d.stages },
  { id: 'xp100', text: 'Earn 100 XP', xp: 30, goal: 100, value: (d) => d.xp },
  { id: 'flawless1', text: 'Finish a stage without a mistake', xp: 40, goal: 1, value: (d) => d.flawless },
  { id: 'stages4', text: 'Complete 4 stages', xp: 50, goal: 4, value: (d) => d.stages },
  { id: 'review1', text: 'Pass a spaced review', xp: 30, goal: 1, value: (d) => d.reviews, needsReview: true },
];

export function dailyQuests(state, day, hasReviews = true) {
  const pool = QUEST_POOL.filter((q) => !q.needsReview || hasReviews);
  const seed = [...day].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 9973, 7);
  const picked = [];
  for (let i = 0; picked.length < Math.min(3, pool.length); i += 1) picked.push(pool[(seed + i) % pool.length]);
  const daily = state.daily.day === day ? state.daily : { xp: 0, stages: 0, flawless: 0, reviews: 0, done: [] };
  return picked.map((q) => ({
    id: q.id, text: q.text, xp: q.xp, goal: q.goal,
    value: Math.min(q.goal, q.value(daily)),
    done: daily.done.includes(q.id),
  }));
}

/* ---------- achievements ---------- */
const completeById = (s, courses, id) => {
  const c = courses.find((x) => x.id === id);
  return !!c && courseComplete(s, c);
};
export const ACHIEVEMENTS = [
  { id: 'first-steps', icon: '♟', name: 'First Steps', text: 'Finish your first guided line.', test: (s) => Object.values(s.lines).some((l) => l.stars >= 1) },
  { id: 'from-memory', icon: '🧠', name: 'From Memory', text: 'Pass your first memory test.', test: (s) => Object.values(s.lines).some((l) => l.stars >= 3) },
  { id: 'gambit-accepted', icon: '♕', name: 'Gambit Accepted', text: "Master every line of the Queen's Gambit Accepted.", test: (s, c) => completeById(s, c, 'qga') },
  { id: 'gambit-declined', icon: '♛', name: 'Gambit Declined', text: "Master every line of the Queen's Gambit Declined.", test: (s, c) => completeById(s, c, 'qgd') },
  { id: 'italian-job', icon: '♗', name: 'The Italian Job', text: 'Master the Italian Game.', test: (s, c) => completeById(s, c, 'italian') },
  { id: 'trickster', icon: '🃏', name: 'Trickster', text: 'Master the Stafford Gambit.', test: (s, c) => completeById(s, c, 'stafford') },
  { id: 'romantic', icon: '⚔️', name: 'Romantic', text: "Master the King's Gambit.", test: (s, c) => completeById(s, c, 'kings-gambit') },
  { id: 'viking', icon: '🪓', name: 'Viking', text: 'Master the Scandinavian Defence.', test: (s, c) => completeById(s, c, 'scandinavian') },
  { id: 'shield', icon: '🛡️', name: 'Shield Wall', text: 'Master any defence course.', test: (s, c) => c.some((x) => x.side === 'black' && courseComplete(s, x)) },
  { id: 'both-sides', icon: '☯️', name: 'Both Sides of the Board', text: 'Master a course as White and one as Black.', test: (s, c) => ['white', 'black'].every((side) => c.some((x) => x.side === side && courseComplete(s, x))) },
  { id: 'flawless', icon: '✨', name: 'Flawless', text: 'Finish a drill or test without a mistake.', test: (s) => s.stats.flawless >= 1 },
  { id: 'flawless-10', icon: '💎', name: 'Precision Player', text: 'Ten flawless drills or tests.', test: (s) => s.stats.flawless >= 10 },
  { id: 'streak-3', icon: '🔥', name: 'Warming Up', text: 'Train three days in a row.', test: (s) => s.streak.count >= 3 },
  { id: 'streak-7', icon: '🔥', name: 'On Fire', text: 'Train seven days in a row.', test: (s) => s.streak.count >= 7 },
  { id: 'streak-30', icon: '🌋', name: 'Unstoppable', text: 'Train thirty days in a row.', test: (s) => s.streak.count >= 30 },
  { id: 'reviewer', icon: '🔁', name: 'It Sticks', text: 'Pass ten spaced reviews.', test: (s) => s.stats.reviews >= 10 },
  { id: 'crown', icon: '👑', name: 'Gauntlet Champion', text: 'Win a gauntlet.', test: (s) => Object.keys(s.crowns).length >= 1 },
  { id: 'lightning', icon: '⚡', name: 'Lightning', text: 'Beat the clock in a blitz finale.', test: (s) => Object.keys(s.blitz).length >= 1 },
  { id: 'storm', icon: '🌩️', name: 'Storm', text: 'Beat the clock in five courses.', test: (s) => Object.keys(s.blitz).length >= 5 },
  { id: 'quester', icon: '📜', name: 'Quester', text: 'Complete ten daily quests.', test: (s) => s.stats.questsDone >= 10 },
  { id: 'knighted', icon: '♞', name: 'Knighted', text: 'Reach the rank of Knight.', test: (s) => levelFromXp(s.xp) >= 3 },
  { id: 'royalty', icon: '♚', name: 'Royalty', text: 'Reach the rank of Queen.', test: (s) => levelFromXp(s.xp) >= 13 },
  { id: 'scholar', icon: '🎓', name: 'Opening Scholar', text: 'Master every course.', test: (s, c) => c.length > 0 && c.every((x) => courseComplete(s, x)) },
];

/* ---------- reducer ---------- */
function touchDay(state, now) {
  const today = dayOf(now);
  let { streak, daily } = state;
  if (daily.day !== today) daily = { day: today, xp: 0, stages: 0, flawless: 0, reviews: 0, done: [] };
  if (streak.lastDay !== today) {
    const yesterday = dayOf(now - DAY);
    streak = { count: streak.lastDay === yesterday ? streak.count + 1 : 1, lastDay: today };
  }
  return { ...state, streak, daily };
}

function settle(state, courses, now, hadReviews) {
  let s = state;
  for (const q of dailyQuests(s, dayOf(now), hadReviews)) {
    if (!q.done && q.value >= q.goal) {
      s = {
        ...s,
        xp: s.xp + q.xp,
        daily: { ...s.daily, xp: s.daily.xp + q.xp, done: [...s.daily.done, q.id] },
        stats: { ...s.stats, questsDone: s.stats.questsDone + 1 },
      };
    }
  }
  const achievements = { ...s.achievements };
  for (const a of ACHIEVEMENTS) if (!achievements[a.id] && a.test(s, courses)) achievements[a.id] = now;
  return { ...s, achievements };
}

export function stageXp(state, { stage, mistakes, repeat }) {
  let xp = BASE_XP[stage] * DIFFICULTIES[state.difficulty].xp;
  if (mistakes === 0 && stage !== 'learn') xp *= 1.5;
  if (repeat) xp *= 0.3;
  return Math.round(xp);
}

export function reduce(state, event, courses = []) {
  const now = event.now ?? Date.now();
  switch (event.type) {
    case 'STAGE_PASSED': {
      const { lineId, stage, mistakes = 0 } = event;
      const hadReviews = dueReviews(state, courses, now).length > 0;
      let s = touchDay(state, now);
      const prev = s.lines[lineId] ?? { stars: 0, runs: 0, srs: null };
      const isReview = stage === 'review';
      const starFor = isReview ? 3 : STAGES.indexOf(stage) + 1;
      const repeat = !isReview && prev.stars >= starFor;
      const xp = stageXp(s, { stage, mistakes, repeat });
      const flawless = mistakes === 0 && stage !== 'learn';
      let { srs } = prev;
      if (stage === 'test' && !srs) srs = { step: 0, due: now + SRS_STEPS[0] * DAY };
      if (isReview) {
        const step = Math.min((srs?.step ?? -1) + 1, SRS_STEPS.length - 1);
        srs = { step, due: now + SRS_STEPS[step] * DAY };
      }
      s = {
        ...s,
        xp: s.xp + xp,
        lastCourse: courses.find((c) => c.lines.some((l) => l.id === lineId))?.id ?? s.lastCourse,
        lines: { ...s.lines, [lineId]: { stars: Math.max(prev.stars, starFor), runs: prev.runs + 1, srs } },
        daily: {
          ...s.daily,
          xp: s.daily.xp + xp,
          stages: s.daily.stages + 1,
          flawless: s.daily.flawless + (flawless ? 1 : 0),
          reviews: s.daily.reviews + (isReview ? 1 : 0),
        },
        stats: {
          ...s.stats,
          stages: s.stats.stages + 1,
          flawless: s.stats.flawless + (flawless ? 1 : 0),
          reviews: s.stats.reviews + (isReview ? 1 : 0),
          mistakes: s.stats.mistakes + mistakes,
        },
      };
      return settle(s, courses, now, hadReviews);
    }
    case 'STAGE_FAILED': {
      const { lineId, stage, mistakes = 0 } = event;
      const prev = state.lines[lineId];
      let s = { ...state, stats: { ...state.stats, mistakes: state.stats.mistakes + mistakes } };
      if (stage === 'review' && prev) {
        s = { ...s, lines: { ...s.lines, [lineId]: { ...prev, srs: { step: 0, due: now + DAY } } } };
      }
      return s;
    }
    case 'GAUNTLET_WON': {
      const hadReviews = dueReviews(state, courses, now).length > 0;
      let s = touchDay(state, now);
      const xp = Math.round(GAUNTLET_XP * DIFFICULTIES[s.difficulty].xp * (s.crowns[event.courseId] ? 0.3 : 1));
      s = {
        ...s,
        xp: s.xp + xp,
        crowns: { ...s.crowns, [event.courseId]: true },
        daily: { ...s.daily, xp: s.daily.xp + xp },
        stats: { ...s.stats, gauntlets: s.stats.gauntlets + 1 },
      };
      return settle(s, courses, now, hadReviews);
    }
    case 'BLITZ_WON': {
      const hadReviews = dueReviews(state, courses, now).length > 0;
      let s = touchDay(state, now);
      const prev = s.blitz[event.courseId];
      const xp = Math.round(BLITZ_XP * DIFFICULTIES[s.difficulty].xp * (prev ? 0.3 : 1));
      s = {
        ...s,
        xp: s.xp + xp,
        blitz: { ...s.blitz, [event.courseId]: { best: Math.max(prev?.best ?? 0, event.timeLeft ?? 0) } },
        daily: { ...s.daily, xp: s.daily.xp + xp },
        stats: { ...s.stats, blitzes: s.stats.blitzes + 1 },
      };
      return settle(s, courses, now, hadReviews);
    }
    case 'CODE_REDEEMED':
      return isUnlockCode(event.code) ? { ...state, settings: { ...state.settings, unlockAll: true } } : state;
    case 'DIFFICULTY_SET':
      return { ...state, difficulty: event.difficulty };
    case 'SETTINGS_CHANGED':
      return { ...state, settings: { ...state.settings, ...event.settings } };
    case 'ONBOARDED':
      return { ...state, onboarded: true };
    case 'RESET':
      return { ...initialState(), settings: state.settings, difficulty: state.difficulty, onboarded: true };
    default:
      return state;
  }
}

/** What changed between two states, for toasts and result screens. */
export function rewardsBetween(before, after) {
  return {
    xp: after.xp - before.xp,
    levelUp: levelFromXp(after.xp) > levelFromXp(before.xp) ? levelFromXp(after.xp) : null,
    achievements: ACHIEVEMENTS.filter((a) => after.achievements[a.id] && !before.achievements[a.id]),
    quests: after.daily.done.filter((id) => !(before.daily.day === after.daily.day ? before.daily.done : []).includes(id)),
  };
}

export function loadState(storage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return initialState();
    const saved = JSON.parse(raw);
    const base = initialState();
    return { ...base, ...saved, settings: { ...base.settings, ...saved.settings }, stats: { ...base.stats, ...saved.stats }, daily: { ...base.daily, ...saved.daily } };
  } catch {
    return initialState();
  }
}

export function saveState(storage, state) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable: progress stays in memory */
  }
}
