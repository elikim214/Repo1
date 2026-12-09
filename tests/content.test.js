import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import { RAW_COURSES } from '../src/content/courses/index.js';
import { buildCourse, positionKey, TAGS, hintLeak } from '../src/domain/course.js';

const only = process.env.COURSE;
const courses = RAW_COURSES.filter((c) => !only || only.split(',').includes(c.id));

describe('course catalogue', () => {
  it('has unique ids and valid prerequisites', () => {
    const ids = RAW_COURSES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    if (only) return;
    for (const c of RAW_COURSES) for (const r of c.requires) expect(ids, `${c.id} requires ${r}`).toContain(r);
  });
});

describe.each(courses.map((c) => [c.id, c]))('course %s', (_id, course) => {
  const built = buildCourse(course); // throws on illegal moves

  it('has the required metadata', () => {
    expect(['white', 'black']).toContain(course.side);
    for (const f of ['title', 'family', 'icon', 'tagline', 'bigIdea']) expect(course[f], f).toBeTruthy();
    expect(course.lines.length).toBeGreaterThanOrEqual(2);
    const lineIds = course.lines.map((l) => l.id);
    expect(new Set(lineIds).size).toBe(lineIds.length);
    for (const l of course.lines) {
      expect(l.name).toBeTruthy();
      expect(l.goal).toBeTruthy();
    }
  });

  it('uses canonical SAN and explains every move', () => {
    for (const line of built.built) {
      for (const p of line.plies) {
        expect(p.authoredSan, `${line.id} ply ${p.index + 1}`).toBe(p.san);
        expect(p.note, `missing note for "${p.key}"`).toBeTruthy();
        expect(p.note.why.length, `short why for "${p.key}"`).toBeGreaterThan(25);
        expect(Object.keys(TAGS), `bad tag for "${p.key}"`).toContain(p.note.tag);
      }
      expect(line.plies.some((p) => p.isPlayer)).toBe(true);
    }
  });

  it('has no orphan notes', () => {
    const used = new Set(built.built.flatMap((l) => l.plies.map((p) => p.key)));
    for (const key of Object.keys(course.notes)) expect(used, `orphan note "${key}"`).toContain(key);
  });

  it('always asks for the same move in the same position', () => {
    const seen = new Map();
    for (const line of built.built) {
      for (const p of line.plies.filter((x) => x.isPlayer)) {
        const k = positionKey(p.fenBefore);
        if (seen.has(k)) expect(p.san, `${line.id}: conflicting repertoire move at "${p.key}"`).toBe(seen.get(k));
        seen.set(k, p.san);
      }
    }
  });

  it('only lists legal, distinct alternatives and mistakes on player moves', () => {
    for (const line of built.built) {
      for (const p of line.plies) {
        const extra = { ...(p.note.alt ?? {}), ...(p.note.wrong ?? {}) };
        if (!p.isPlayer) {
          expect(Object.keys(extra), `alt/wrong on opponent move "${p.key}"`).toHaveLength(0);
          continue;
        }
        const legal = new Chess(p.fenBefore).moves();
        for (const [san, text] of Object.entries(extra)) {
          expect(legal, `"${san}" is not legal at "${p.key}"`).toContain(san);
          expect(san).not.toBe(p.san);
          expect(text.length).toBeGreaterThan(20);
        }
      }
    }
  });
  it('gives every player move a strategy hint that does not give the move away', () => {
    for (const line of built.built) {
      for (const p of line.plies) {
        if (!p.isPlayer) {
          expect(p.note.hint, `hint on opponent move "${p.key}"`).toBeUndefined();
          continue;
        }
        expect(p.note.hint, `missing hint for "${p.key}"`).toBeTruthy();
        expect(p.note.hint.length, `short hint for "${p.key}"`).toBeGreaterThan(30);
        expect(p.note.hint.length, `long hint for "${p.key}"`).toBeLessThan(240);
        expect(hintLeak(p), `hint for "${p.key}" gives away the move`).toBeNull();
      }
    }
  });
});
