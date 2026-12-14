import { describe, it, expect } from 'vitest';
import { mergeProgress } from '../src/domain/cloud.js';
import { initialState } from '../src/domain/progress.js';

const make = (patch) => ({ ...initialState(), ...patch });

describe('mergeProgress', () => {
  it('returns the local state when nothing is saved in the cloud', () => {
    const local = make({ xp: 50 });
    expect(mergeProgress(local, null)).toBe(local);
  });

  it('keeps the best of both sides', () => {
    const local = make({
      xp: 120, onboarded: true, difficulty: 'club',
      lines: { a: { stars: 3, runs: 4, srs: { step: 1, due: 500 } }, b: { stars: 1, runs: 1, srs: null } },
      crowns: { qga: true }, blitz: { qga: { best: 4000 } },
      achievements: { first: 100 }, stats: { ...initialState().stats, stages: 5 },
    });
    const cloud = make({
      xp: 300, onboarded: true, difficulty: 'beginner',
      lines: { a: { stars: 2, runs: 2, srs: null }, c: { stars: 3, runs: 3, srs: { step: 0, due: 900 } } },
      crowns: { italian: true }, blitz: { qga: { best: 9000 }, italian: { best: 1000 } },
      achievements: { first: 50, memory: 70 }, stats: { ...initialState().stats, stages: 9, flawless: 2 },
    });
    const m = mergeProgress(local, cloud);
    expect(m.xp).toBe(300);
    expect(m.lines.a).toEqual({ stars: 3, runs: 4, srs: { step: 1, due: 500 } });
    expect(m.lines.b.stars).toBe(1);
    expect(m.lines.c.stars).toBe(3);
    expect(m.crowns).toEqual({ qga: true, italian: true });
    expect(m.blitz).toEqual({ qga: { best: 9000 }, italian: { best: 1000 } });
    expect(m.achievements).toEqual({ first: 50, memory: 70 });
    expect(m.stats.stages).toBe(9);
    expect(m.stats.flawless).toBe(2);
    expect(m.difficulty).toBe('club');
  });

  it('a fresh device adopts the saved setup', () => {
    const cloud = make({ onboarded: true, difficulty: 'master', settings: { ...initialState().settings, voice: false, unlockAll: true } });
    const m = mergeProgress(initialState(), cloud);
    expect(m.onboarded).toBe(true);
    expect(m.difficulty).toBe('master');
    expect(m.settings.voice).toBe(false);
    expect(m.settings.unlockAll).toBe(true);
  });

  it('takes the more recent streak and merges same-day quests', () => {
    const local = make({ streak: { count: 2, lastDay: '2026-01-05' }, daily: { day: '2026-01-05', xp: 40, stages: 2, flawless: 0, reviews: 0, done: ['stages2'] } });
    const cloud = make({ streak: { count: 7, lastDay: '2026-01-04' }, daily: { day: '2026-01-05', xp: 90, stages: 1, flawless: 1, reviews: 0, done: ['flawless1'] } });
    const m = mergeProgress(local, cloud);
    expect(m.streak).toEqual({ count: 2, lastDay: '2026-01-05' });
    expect(m.daily.xp).toBe(90);
    expect(m.daily.stages).toBe(2);
    expect(m.daily.done.sort()).toEqual(['flawless1', 'stages2']);
  });

  it('is safe against saves from an older version', () => {
    const m = mergeProgress(initialState(), { xp: 10, lines: { a: { stars: 1 } } });
    expect(m.xp).toBe(10);
    expect(m.lines.a.stars).toBe(1);
    expect(m.blitz).toEqual({});
  });
});
