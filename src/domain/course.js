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
