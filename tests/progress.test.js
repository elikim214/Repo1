import { describe, it, expect } from 'vitest';
import {
  initialState, reduce, levelFromXp, xpForLevel, courseUnlocked, courseComplete, nextStep,
  dueReviews, rewardsBetween, stageXp, dailyQuests, dayOf, DAY, SRS_STEPS, stageUnlocked,
} from '../src/domain/progress.js';

const courses = [
  { id: 'a', side: 'white', requires: [], lines: [{ id: 'a1' }, { id: 'a2' }] },
  { id: 'b', side: 'black', requires: ['a'], lines: [{ id: 'b1' }] },
];
const T0 = new Date(2026, 0, 10, 12).getTime();
const pass = (s, lineId, stage, extra = {}) => reduce(s, { type: 'STAGE_PASSED', lineId, stage, now: T0, ...extra }, courses);
const master = (s, lineId, now = T0) => ['learn', 'drill', 'test'].reduce((acc, stage) => pass(acc, lineId, stage, { now }), s);

describe('levels', () => {
  it('level thresholds round-trip', () => {
    for (let l = 1; l < 20; l += 1) {
      expect(levelFromXp(xpForLevel(l))).toBe(l);
      expect(levelFromXp(xpForLevel(l + 1) - 1)).toBe(l);
    }
  });
});

describe('stage progression', () => {
  it('awards stars in order and never removes them', () => {
    let s = pass(initialState(), 'a1', 'learn');
    expect(s.lines.a1.stars).toBe(1);
    expect(stageUnlocked(s, 'a1', 'drill')).toBe(true);
    expect(stageUnlocked(s, 'a1', 'test')).toBe(false);
    s = pass(s, 'a1', 'drill');
    s = pass(s, 'a1', 'learn');
    expect(s.lines.a1.stars).toBe(2);
  });

  it('pays less XP for repeating a stage and more for a flawless run', () => {
    const s1 = pass(initialState(), 'a1', 'learn');
    const first = stageXp(s1, { stage: 'drill', mistakes: 1, repeat: false });
    expect(stageXp(s1, { stage: 'drill', mistakes: 1, repeat: true })).toBeLessThan(first);
    const clean = pass(s1, 'a1', 'drill', { mistakes: 0 });
    const messy = pass(s1, 'a1', 'drill', { mistakes: 2 });
    expect(clean.xp).toBeGreaterThan(messy.xp);
    expect(clean.stats.flawless).toBe(1);
  });

  it('pays more on harder difficulty', () => {
    const easy = pass(initialState(), 'a1', 'learn');
    const hard = pass(reduce(initialState(), { type: 'DIFFICULTY_SET', difficulty: 'master' }), 'a1', 'learn');
    expect(hard.xp).toBeGreaterThan(easy.xp);
  });
});

describe('unlocking', () => {
  it('unlocks a course only when its prerequisites are mastered', () => {
    let s = initialState();
    expect(courseUnlocked(s, courses[1], courses)).toBe(false);
    s = master(s, 'a1');
    expect(courseUnlocked(s, courses[1], courses)).toBe(false);
    s = master(s, 'a2');
    expect(courseComplete(s, courses[0])).toBe(true);
    expect(courseUnlocked(s, courses[1], courses)).toBe(true);
  });

  it('unlockAll opens everything', () => {
    const s = reduce(initialState(), { type: 'SETTINGS_CHANGED', settings: { unlockAll: true } });
    expect(courseUnlocked(s, courses[1], courses)).toBe(true);
  });

  it('nextStep stays in the quest being played and moves to the line after the current one', () => {
    const three = [
      { id: 'a', side: 'white', requires: [], lines: [{ id: 'a1' }, { id: 'a2' }] },
      { id: 'c', side: 'white', requires: [], lines: [{ id: 'c1' }, { id: 'c2' }, { id: 'c3' }] },
    ];
    const run = (s, lineId) => ['learn', 'drill', 'test'].reduce((acc, stage) => reduce(acc, { type: 'STAGE_PASSED', lineId, stage, now: T0 }, three), s);
    let s = run(initialState(), 'c2');
    expect(s.lastCourse).toBe('c');
    // campaign order alone would send the player back to course a
    expect(nextStep(s, three)).toMatchObject({ course: { id: 'a' }, line: { id: 'a1' } });
    expect(nextStep(s, three, { courseId: 'c', afterLineId: 'c2' })).toMatchObject({ course: { id: 'c' }, line: { id: 'c3' } });
    s = run(s, 'c3');
    expect(nextStep(s, three, { courseId: 'c', afterLineId: 'c3' })).toMatchObject({ course: { id: 'c' }, line: { id: 'c1' } });
    s = run(s, 'c1');
    expect(nextStep(s, three, { courseId: 'c', afterLineId: 'c1' })).toMatchObject({ course: { id: 'a' } });
  });

  it('an unlock code opens everything, a wrong code does nothing', () => {
    const wrong = reduce(initialState(), { type: 'CODE_REDEEMED', code: 'opensesame' });
    expect(courseUnlocked(wrong, courses[1], courses)).toBe(false);
    const right = reduce(initialState(), { type: 'CODE_REDEEMED', code: '  checkmate ' });
    expect(courseUnlocked(right, courses[1], courses)).toBe(true);
  });

  it('nextStep walks the campaign', () => {
    let s = initialState();
    expect(nextStep(s, courses)).toMatchObject({ line: { id: 'a1' }, stage: 'learn' });
    s = pass(s, 'a1', 'learn');
    expect(nextStep(s, courses).stage).toBe('drill');
    s = master(master(s, 'a1'), 'a2');
    expect(nextStep(s, courses)).toMatchObject({ course: { id: 'b' }, stage: 'learn' });
    s = master(s, 'b1');
    expect(nextStep(s, courses)).toBeNull();
  });
});

describe('spaced repetition', () => {
  it('schedules a review after a test and stretches the interval on success', () => {
    let s = master(initialState(), 'a1');
    expect(dueReviews(s, courses, T0)).toHaveLength(0);
    expect(dueReviews(s, courses, T0 + DAY)).toHaveLength(1);
    s = pass(s, 'a1', 'review', { now: T0 + DAY });
    expect(s.lines.a1.srs.step).toBe(1);
    expect(s.lines.a1.srs.due).toBe(T0 + DAY + SRS_STEPS[1] * DAY);
    expect(s.lines.a1.stars).toBe(3);
  });

  it('resets the interval when a review is failed', () => {
    let s = master(initialState(), 'a1');
    s = pass(s, 'a1', 'review', { now: T0 + DAY });
    s = reduce(s, { type: 'STAGE_FAILED', lineId: 'a1', stage: 'review', now: T0 + 5 * DAY }, courses);
    expect(s.lines.a1.srs).toEqual({ step: 0, due: T0 + 6 * DAY });
  });
});

describe('streaks, quests and achievements', () => {
  it('counts consecutive days and resets after a gap', () => {
    let s = pass(initialState(), 'a1', 'learn', { now: T0 });
    s = pass(s, 'a1', 'learn', { now: T0 + DAY });
    expect(s.streak.count).toBe(2);
    s = pass(s, 'a1', 'learn', { now: T0 + 2 * DAY });
    expect(s.streak.count).toBe(3);
    expect(s.achievements['streak-3']).toBeTruthy();
    s = pass(s, 'a1', 'learn', { now: T0 + 5 * DAY });
    expect(s.streak.count).toBe(1);
  });

  it('offers three daily quests and pays each once', () => {
    const quests = dailyQuests(initialState(), dayOf(T0));
    expect(quests).toHaveLength(3);
    expect(new Set(quests.map((q) => q.id)).size).toBe(3);
    let s = initialState();
    for (let i = 0; i < 8; i += 1) s = pass(s, 'a1', 'learn');
    const done = s.daily.done;
    expect(done.length).toBeGreaterThan(0);
    expect(new Set(done).size).toBe(done.length);
    expect(s.stats.questsDone).toBe(done.length);
  });

  it('reports rewards between two states', () => {
    const before = initialState();
    const after = pass(before, 'a1', 'learn');
    const r = rewardsBetween(before, after);
    expect(r.xp).toBeGreaterThan(0);
    expect(r.achievements.map((a) => a.id)).toContain('first-steps');
  });

  it('gauntlet grants a crown', () => {
    const s = reduce(initialState(), { type: 'GAUNTLET_WON', courseId: 'a', now: T0 }, courses);
    expect(s.crowns.a).toBe(true);
    expect(s.achievements.crown).toBeTruthy();
  });

  it('blitz records the best time left and grants the achievement', () => {
    let s = reduce(initialState(), { type: 'BLITZ_WON', courseId: 'a', timeLeft: 12000, now: T0 }, courses);
    expect(s.blitz.a.best).toBe(12000);
    expect(s.achievements.lightning).toBeTruthy();
    const xp1 = s.xp;
    s = reduce(s, { type: 'BLITZ_WON', courseId: 'a', timeLeft: 5000, now: T0 }, courses);
    expect(s.blitz.a.best).toBe(12000);
    expect(s.xp - xp1).toBeLessThan(xp1);
  });

  it('reset keeps settings but clears progress', () => {
    let s = reduce(initialState(), { type: 'SETTINGS_CHANGED', settings: { voice: false } });
    s = reduce(master(s, 'a1'), { type: 'RESET' });
    expect(s.xp).toBe(0);
    expect(s.lines).toEqual({});
    expect(s.settings.voice).toBe(false);
  });
});
