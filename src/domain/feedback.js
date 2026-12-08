import { Chess } from 'chess.js';
import { pieceName } from './course.js';

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

/** Biggest immediate material loss the side to move can inflict, with the capture that does it. */
function worstCapture(chess) {
  let worst = { loss: 0, move: null, hanging: false };
  for (const c of chess.moves({ verbose: true })) {
    if (!c.captured) continue;
    const gain = VALUE[c.captured];
    const probe = new Chess(chess.fen());
    probe.move(c);
    const canRecapture = probe.moves({ verbose: true }).some((r) => r.to === c.to && r.captured);
    const loss = canRecapture ? gain - VALUE[c.piece] : gain;
    if (loss > worst.loss) worst = { loss, move: c, hanging: !canRecapture };
  }
  return worst;
}

function mateInOne(chess) {
  for (const m of chess.moves({ verbose: true })) {
    if (m.san.endsWith('#')) return m;
  }
  return null;
}

/**
 * Explain, in plain words, what is wrong with a legal move that is not the
 * move we are teaching. Never reveals the expected move.
 */
export function explainWrongMove(fenBefore, attempt, expected) {
  const opponent = attempt.color === 'w' ? 'Black' : 'White';
  const after = new Chess(fenBefore);
  after.move({ from: attempt.from, to: attempt.to, promotion: 'q' });

  const mate = mateInOne(after);
  if (mate) return `That allows checkmate in one: ${opponent} plays ${mate.san}.`;

  const baseline = new Chess(fenBefore);
  baseline.move({ from: expected.from, to: expected.to, promotion: 'q' });
  const base = worstCapture(baseline);
  const worst = worstCapture(after);
  if (worst.move && worst.loss > base.loss && worst.loss >= 1) {
    const victim = pieceName(worst.move.captured);
    const sq = worst.move.to;
    if (worst.hanging) {
      return `That leaves your ${victim} on ${sq} undefended. ${opponent} can simply take it with ${worst.move.san}.`;
    }
    return `That loses material. ${opponent} plays ${worst.move.san}, giving up a ${pieceName(worst.move.piece)} for your ${victim}.`;
  }

  if (attempt.from === expected.from) {
    return `Right piece, wrong square. Think about where the ${pieceName(attempt.piece)} does the most work.`;
  }
  if (attempt.piece === 'q' && fenBefore.split(' ')[5] <= 6) {
    return 'Bringing the queen out this early lets the opponent develop with tempo by attacking it. Look for a developing move.';
  }
  if (expected.captured && !attempt.captured) {
    return 'That is playable, but there is something better to do with this move. Look at what can be captured.';
  }
  return 'That move is legal, but it does not fit the plan in this position. Think about what the last move changed.';
}
