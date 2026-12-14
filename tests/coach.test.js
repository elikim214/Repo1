import { describe, it, expect } from 'vitest';
import { Chess } from 'chess.js';
import { sanToWords, forVoice } from '../src/domain/speech.js';
import { explainWrongMove } from '../src/domain/feedback.js';

describe('sanToWords', () => {
  it.each([
    ['e4', 'Pawn to e4'],
    ['dxc4', 'D pawn takes c4'],
    ['Nf3', 'Knight to f3'],
    ['Nbd2', 'Knight on b to d2'],
    ['Bxf7+', 'Bishop takes f7, check'],
    ['O-O', 'Castle kingside'],
    ['O-O-O', 'Castle queenside'],
    ['Qh1#', 'Queen to h1, checkmate'],
    ['fxg1=N+', 'F pawn takes g1, promoting to a knight, check'],
  ])('%s -> %s', (san, words) => expect(sanToWords(san)).toBe(words));

  it('cleans notation inside sentences', () => {
    expect(forVoice('Watch for ...Bg4 and O-O.')).toBe('Watch for bishop g4 and castling kingside.');
  });
});

describe('explainWrongMove', () => {
  const tryMove = (fen, wrong, right) => {
    const a = new Chess(fen).move(wrong);
    const e = new Chess(fen).move(right);
    return explainWrongMove(fen, a, e);
  };

  it('spots a hanging piece', () => {
    // After 1.d4 d5 2.c4 dxc4 3.e3 b5: Bxc4 loses the bishop to the b5 pawn.
    const c = new Chess();
    ['d4', 'd5', 'c4', 'dxc4', 'e3', 'b5'].forEach((m) => c.move(m));
    expect(tryMove(c.fen(), 'Bxc4', 'a4')).toMatch(/loses material|undefended/);
  });

  it('spots mate in one', () => {
    const c = new Chess();
    ['f3', 'e5'].forEach((m) => c.move(m));
    expect(tryMove(c.fen(), 'g4', 'e4')).toMatch(/checkmate in one.*Qh4#/);
  });

  it('recognises the right piece on the wrong square', () => {
    expect(tryMove(new Chess().fen(), 'Nh3', 'Nf3')).toMatch(/Right piece/);
  });

  it('never names the expected move', () => {
    expect(tryMove(new Chess().fen(), 'a3', 'd4')).not.toMatch(/d4/);
  });
});
