import { pieceName } from './course.js';

const LETTER = { N: 'n', B: 'b', R: 'r', Q: 'q', K: 'k' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Turn SAN into words a voice can read: "Nbd2" -> "Knight to d2". */
export function sanToWords(san) {
  let suffix = '';
  if (san.endsWith('#')) suffix = ', checkmate';
  else if (san.endsWith('+')) suffix = ', check';
  const core = san.replace(/[+#]/g, '');
  if (core === 'O-O') return `Castle kingside${suffix}`;
  if (core === 'O-O-O') return `Castle queenside${suffix}`;

  const m = core.match(/^([NBRQK])?([a-h])?([1-8])?(x)?([a-h][1-8])(?:=([NBRQ]))?$/);
  if (!m) return san;
  const [, pieceLetter, fromFile, fromRank, takes, dest, promo] = m;
  const piece = pieceName(pieceLetter ? LETTER[pieceLetter] : 'p');
  let subject = cap(piece);
  if (pieceLetter && (fromFile || fromRank)) subject += ` on ${fromFile ?? ''}${fromRank ?? ''}`;
  if (!pieceLetter && takes) subject = `${fromFile} pawn`.replace(/^./, (c) => c.toUpperCase());
  let out = `${subject} ${takes ? 'takes' : 'to'} ${dest}`;
  if (promo) out += `, promoting to a ${pieceName(LETTER[promo])}`;
  return out + suffix;
}

/** Make coaching text friendlier for text-to-speech. */
export function forVoice(text) {
  return text
    .replace(/\.\.\.(?=[A-Za-z])/g, '')
    .replace(/\bO-O-O\b/g, 'castling queenside')
    .replace(/\bO-O\b/g, 'castling kingside')
    .replace(/\b([NBRQK])x?([a-h][1-8])\b/g, (_, p, sq) => `${pieceName(LETTER[p])} ${sq}`)
    .replace(/\b([a-h])x([a-h][1-8])\b/g, '$1 takes $2');
}

let cachedVoice = null;

export function listVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('en'));
}

function pickVoice(preferredURI) {
  const voices = listVoices();
  if (!voices.length) return null;
  if (preferredURI) {
    const exact = voices.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  if (cachedVoice && voices.includes(cachedVoice)) return cachedVoice;
  const score = (v) =>
    (/natural|neural|enhanced|premium/i.test(v.name) ? 4 : 0) +
    (/google|samantha|daniel|karen|aria|jenny|guy/i.test(v.name) ? 2 : 0) +
    (v.lang === 'en-US' || v.lang === 'en-GB' ? 1 : 0);
  cachedVoice = [...voices].sort((a, b) => score(b) - score(a))[0];
  return cachedVoice;
}

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function stopSpeaking() {
  if (speechSupported()) window.speechSynthesis.cancel();
}

/** Queue a sentence. Pass { interrupt: true } to cut off whatever is being said. */
export function speak(text, { enabled = true, rate = 1, voiceURI = null, interrupt = false } = {}) {
  if (!enabled || !speechSupported() || !text) return;
  const synth = window.speechSynthesis;
  if (interrupt) synth.cancel();
  const u = new SpeechSynthesisUtterance(forVoice(text));
  const voice = pickVoice(voiceURI);
  if (voice) u.voice = voice;
  u.rate = rate;
  u.pitch = 1;
  synth.speak(u);
}
