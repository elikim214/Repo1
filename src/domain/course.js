import { Chess } from 'chess.js';

/** Strategic themes a move can teach. Shown as a chip next to every explanation. */
export const TAGS = {
  center: 'Control the centre',
  development: 'Develop pieces',
  'king-safety': 'King safety',
  tempo: 'Gain time',
  tactic: 'Tactic',
  trap: 'Trap',
  structure: 'Pawn structure',
  space: 'Gain space',
  attack: 'Attack',
  defense: 'Defence',
  material: 'Win material',
  plan: 'Long-term plan',
};

/** Fallback strategy clue per theme, used when a move has no authored hint. */
export const TAG_HINTS = {
  center: 'Think about the centre. Which move claims or challenges the central squares?',
  development: 'One of your pieces is still waiting at home. Bring it to a square where it does some work.',
  'king-safety': 'Look at your king. Is it as safe as it could be?',
  tempo: 'Find a move that improves your position and forces the opponent to react.',
  tactic: 'There is a tactic here. Look for loose pieces, pins and pieces doing two jobs.',
  trap: 'The opponent has just made a mistake. Look for the forcing move that punishes it.',
  structure: 'Think about the pawns. Which pawn move or capture leaves you with the healthier structure?',
  space: 'You can gain room here. Which advance takes useful squares away from the opponent?',
  attack: 'Your pieces are aimed at the enemy king. Find the move that adds to the pressure.',
  defense: 'Ask what the opponent is threatening, and stop it before it happens.',
  material: 'Something can be won here. Check every capture.',
  plan: 'No fireworks needed. Improve the piece that is doing the least.',
};

const PIECE_NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const pieceName = (p) => PIECE_NAMES[p] ?? 'piece';

/**
 * Expand a line ("d4 d5 c4 ...") into plies with positions, squares and the
 * coaching note for each move. Notes are keyed by the full move prefix, so a
 * move shared by several lines is explained once.
 * Throws if a move is illegal.
 */
export function buildLine(course, line) {
  const chess = new Chess();
  const sans = line.moves.trim().split(/\s+/);
  const playerColor = course.side === 'white' ? 'w' : 'b';
  const plies = [];
  let key = '';
  sans.forEach((san, index) => {
    const fenBefore = chess.fen();
    let mv;
    try {
      mv = chess.move(san);
    } catch {
      throw new Error(`${course.id}/${line.id}: illegal move "${san}" at ply ${index + 1}`);
    }
    key = key ? `${key} ${san}` : san;
    plies.push({
      index,
      key,
      san: mv.san,
      authoredSan: san,
      from: mv.from,
      to: mv.to,
      piece: mv.piece,
      captured: mv.captured,
      color: mv.color,
      isPlayer: mv.color === playerColor,
      fenBefore,
      fenAfter: chess.fen(),
      note: course.notes[key] ?? null,
    });
  });
  return { ...line, courseId: course.id, plies };
}

export function buildCourse(course) {
  return { ...course, built: course.lines.map((l) => buildLine(course, l)) };
}

/** Position identity ignoring move counters. */
export const positionKey = (fen) => fen.split(' ').slice(0, 4).join(' ');

/**
 * A strategy hint must describe the idea without naming the move. Returns the
 * word that gives it away, or null if the hint is safe.
 */
export function hintLeak(ply) {
  const text = (ply.note?.hint ?? '').toLowerCase();
  const banned = [ply.to, ply.from, 'castl'];
  if (ply.piece !== 'p' && ply.piece !== 'k') banned.push(pieceName(ply.piece));
  if (ply.san.length > 2) banned.push(ply.san.replace(/[+#]/g, '').toLowerCase());
  return banned.find((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[-+]/g, '\\$&')}`).test(text)) ?? null;
}
