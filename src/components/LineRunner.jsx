import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { TAGS, TAG_HINTS } from '../domain/course.js';
import { sanToWords, speak, stopSpeaking, speechSupported } from '../domain/speech.js';
import { explainWrongMove } from '../domain/feedback.js';
import { playSfx } from '../audio/sfx.js';

const GOLD = 'rgba(232, 184, 74, 0.95)';
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Wait until the voice has finished (or a cap is hit), then run fn. */
function afterSpeech(fn, { min, max, voice }) {
  const start = Date.now();
  let timer;
  const tick = () => {
    const elapsed = Date.now() - start;
    const talking = voice && speechSupported() && window.speechSynthesis.speaking;
    if (elapsed >= min && (!talking || elapsed >= max)) fn();
    else timer = setTimeout(tick, 120);
  };
  timer = setTimeout(tick, min);
  return () => clearTimeout(timer);
}

function MoveCard({ ply, who, showDeep, dim }) {
  return (
    <div className={`coach-card ${dim ? 'dim' : ''}`}>
      <div className="coach-head">
        <span className="coach-who">{who}</span>
        <span className="coach-san">{ply.san}</span>
        <span className="chip">{TAGS[ply.note.tag]}</span>
      </div>
      <p>{ply.note.why}</p>
      {showDeep && ply.note.deep && (
        <p className="deep"><strong>Master&apos;s insight.</strong> {ply.note.deep}</p>
      )}
    </div>
  );
}

/**
 * Plays one line. `mode` is learn (guided), drill (hints on mistakes), or a
 * memory mode with lives (test / review / gauntlet), or blitz (against the clock).
 */
export const BLITZ_PENALTY_MS = 5000;

export default function LineRunner({ line, course, mode, diff, settings, livesStart, clockStart = 0, onFinish, onProgress }) {
  const { plies } = line;
  const blitz = mode === 'blitz';
  const usesLives = mode === 'test' || mode === 'review' || mode === 'gauntlet';
  const talk = settings.voice && !blitz; // no time for speeches against the clock
  const [ply, setPly] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongHere, setWrongHere] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [lives, setLives] = useState(livesStart);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);
  const [over, setOver] = useState(false);
  const [clock, setClock] = useState(clockStart);
  const clockRef = useRef(clockStart);
  clockRef.current = clock;
  const finished = useRef(false);

  const current = plies[ply];
  const last = ply > 0 ? plies[ply - 1] : null;
  const prev = ply > 1 ? plies[ply - 2] : null;
  const fen = ply === 0 ? plies[0].fenBefore : last.fenAfter;
  const opponent = course.side === 'white' ? 'Black' : 'White';
  const myTurn = !!current?.isPlayer && !over;
  const voice = { enabled: talk, rate: settings.rate, voiceURI: settings.voiceURI };

  // Hint ladder: 1 = the idea, 2 = which piece, 3 = the move. Mistakes in a drill climb it automatically.
  const autoLevel = mode === 'drill' ? Math.max(0, Math.min(3, wrongHere - (diff.hintAfter - 1))) : 0;
  const level = Math.max(hintLevel, autoLevel);
  const revealed = mode === 'learn' || level >= 3 || ((usesLives || blitz) && wrongHere >= 2);
  const showPiece = revealed || level >= 2;
  const showIdea = myTurn && !revealed && level >= 1;
  const idea = current?.isPlayer ? current.note.hint ?? TAG_HINTS[current.note.tag] : null;

  useEffect(() => {
    if (showIdea) speak(`Hint. ${idea}`, voice);
  }, [showIdea, ply]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { onProgress?.({ ply, total: plies.length, lives, clock }); }, [ply, lives, clock]); // eslint-disable-line react-hooks/exhaustive-deps

  // Blitz: the clock only runs while it is the player's turn, like a chess clock.
  useEffect(() => {
    if (!blitz || !myTurn) return undefined;
    const t = setInterval(() => setClock((c) => c - 100), 100);
    return () => clearInterval(t);
  }, [blitz, myTurn]);

  useEffect(() => {
    if (!blitz || clock > 0 || finished.current) return;
    finished.current = true;
    setOver(true);
    onFinish({ won: false, mistakes, lives, clock: 0, missed: current, timeout: true });
  }, [clock]); // eslint-disable-line react-hooks/exhaustive-deps

  // Opponent replies, or the line ends.
  useEffect(() => {
    if (over) return undefined;
    if (!current) {
      return afterSpeech(() => {
        if (finished.current) return;
        finished.current = true;
        onFinish({ won: true, mistakes, lives, clock: clockRef.current });
      }, { min: blitz ? 350 : 900, max: 9000, voice: talk });
    }
    if (current.isPlayer) {
      if (mode === 'learn') speak(`Your move. ${sanToWords(current.san)}. ${current.note.why}`, voice);
      return undefined;
    }
    return afterSpeech(() => {
      playSfx(current.captured ? 'capture' : 'move', settings.sfx);
      speak(`${opponent} plays ${sanToWords(current.san)}. ${current.note.why}`, voice);
      setPly((p) => p + 1);
    }, { min: blitz ? 350 : ply === 0 ? 700 : 900, max: 14000, voice: talk });
  }, [ply, over]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => stopSpeaking(), []);

  function attempt(from, to) {
    if (!myTurn) return false;
    let mv;
    try {
      mv = new Chess(fen).move({ from, to, promotion: 'q' });
    } catch {
      return false;
    }
    setSelected(null);
    if (mv.san === current.san) {
      playSfx(mv.captured ? 'capture' : 'move', settings.sfx);
      if (mode === 'learn') stopSpeaking();
      else {
        playSfx('correct', settings.sfx);
        speak(`Correct. ${current.note.why}`, { ...voice, interrupt: true });
      }
      setFeedback(null);
      setWrongHere(0);
      setHintLevel(0);
      setPly(ply + 1);
      return true;
    }
    const alt = current.note.alt?.[mv.san];
    if (alt) {
      playSfx('hint', settings.sfx);
      setFeedback({ kind: 'alt', san: mv.san, text: alt });
      speak(`${alt} Now find the move this course recommends.`, { ...voice, interrupt: true });
      return false;
    }
    const text = current.note.wrong?.[mv.san] ?? explainWrongMove(fen, mv, current);
    playSfx('wrong', settings.sfx);
    setFeedback({ kind: 'wrong', san: mv.san, text });
    speak(text, { ...voice, interrupt: true });
    setMistakes(mistakes + 1);
    setWrongHere(wrongHere + 1);
    if (blitz) setClock((c) => c - BLITZ_PENALTY_MS);
    if (usesLives) {
      const left = lives - 1;
      setLives(left);
      if (left <= 0) {
        setOver(true);
        finished.current = true;
        setTimeout(() => onFinish({ won: false, mistakes: mistakes + 1, lives: 0, missed: current }), 1600);
      }
    }
    return false;
  }

  function onSquareClick(square) {
    if (!myTurn) return;
    if (selected && selected !== square && attempt(selected, square)) return;
    const piece = new Chess(fen).get(square);
    setSelected(piece && piece.color === current.color ? square : null);
  }

  function nextHint() {
    const next = level + 1;
    playSfx('hint', settings.sfx);
    stopSpeaking();
    if (next === 2) speak('This is the piece to move.', voice);
    if (next >= 3) {
      setMistakes(mistakes + 1);
      speak(`${sanToWords(current.san)}. ${current.note.why}`, voice);
    }
    setHintLevel(next);
  }

  const squareStyles = useMemo(() => {
    const s = {};
    if (last) {
      s[last.from] = { background: 'rgba(232, 184, 74, 0.28)' };
      s[last.to] = { background: 'rgba(232, 184, 74, 0.42)' };
    }
    if (myTurn && showPiece) s[current.from] = { boxShadow: `inset 0 0 0 4px ${GOLD}` };
    if (selected) {
      s[selected] = { background: 'rgba(111, 207, 127, 0.55)' };
      for (const m of new Chess(fen).moves({ square: selected, verbose: true })) {
        s[m.to] = {
          ...s[m.to],
          backgroundImage: m.captured
            ? 'radial-gradient(circle, transparent 58%, rgba(20,17,15,.35) 60%)'
            : 'radial-gradient(circle, rgba(20,17,15,.35) 22%, transparent 24%)',
        };
      }
    }
    return s;
  }, [fen, selected, showPiece, myTurn]); // eslint-disable-line react-hooks/exhaustive-deps

  const arrows = myTurn && revealed ? [[current.from, current.to, GOLD]] : [];

  return (
    <div className="trainer-body">
      <div className="board-wrap">
        <Chessboard
          id="quest-board"
          position={fen}
          boardOrientation={course.side}
          onPieceDrop={(from, to) => attempt(from, to)}
          onSquareClick={onSquareClick}
          isDraggablePiece={({ piece }) => myTurn && piece[0] === current.color}
          customArrows={arrows}
          customSquareStyles={squareStyles}
          customDarkSquareStyle={{ backgroundColor: '#8f6a4c' }}
          customLightSquareStyle={{ backgroundColor: '#ecdcc0' }}
          customBoardStyle={{ borderRadius: 8, boxShadow: '0 10px 30px rgba(0,0,0,.45)' }}
          animationDuration={220}
          areArrowsAllowed={false}
        />
      </div>

      <div className="coach" aria-live="polite">
        {feedback && (
          <div className={`coach-card feedback ${feedback.kind}`}>
            <div className="coach-head">
              <span className="coach-who">{feedback.kind === 'alt' ? 'Good move, but not ours' : 'Not this one'}</span>
              <span className="coach-san">{feedback.san}</span>
            </div>
            <p>{feedback.text}</p>
            {feedback.kind === 'alt' && <p className="muted small">No penalty. Now find the move this course recommends.</p>}
          </div>
        )}

        {myTurn && revealed && (
          <div className="coach-card prompt">
            <div className="coach-head">
              <span className="coach-who">Your move</span>
              <span className="coach-san">{current.san}</span>
              <span className="chip">{TAGS[current.note.tag]}</span>
            </div>
            <p className="say">{sanToWords(current.san)}.</p>
            <p>{current.note.why}</p>
            {diff.deep && current.note.deep && (
              <p className="deep"><strong>Master&apos;s insight.</strong> {current.note.deep}</p>
            )}
          </div>
        )}
        {myTurn && !revealed && (
          <div className="coach-card prompt">
            <div className="coach-head">
              <span className="coach-who">Your move</span>
              {showIdea && <span className="chip">{TAGS[current.note.tag]}</span>}
            </div>
            {showIdea ? (
              <p className="idea"><strong>The idea.</strong> {idea}</p>
            ) : (
              <p>{mode === 'drill' ? 'Play the move you learned. Ask for a hint if you are stuck.' : blitz ? 'The clock is running. A wrong move costs five seconds.' : 'Play it from memory. No hints here.'}</p>
            )}
            {showPiece && <p className="muted small">The piece to move is highlighted on the board.</p>}
            {mode === 'drill' && (
              <button className="btn small" onClick={nextHint}>
                {['Hint: what is the idea?', 'Hint: which piece?', 'Show me the move'][level]}
              </button>
            )}
          </div>
        )}
        {!myTurn && current && !over && (
          <div className="coach-card thinking"><p className="muted">{opponent} is replying…</p></div>
        )}

        {last && (
          <MoveCard
            ply={last}
            who={last.isPlayer ? 'You played' : `${opponent} played`}
            showDeep={diff.deep && last.isPlayer}
            dim={myTurn && revealed}
          />
        )}
        {prev && mode !== 'learn' && (
          <MoveCard ply={prev} who={prev.isPlayer ? 'You played' : `${cap(opponent)} played`} showDeep={false} dim />
        )}
        {!last && mode !== 'gauntlet' && !blitz && (
          <div className="coach-card dim"><p>{line.goal}</p></div>
        )}
      </div>
    </div>
  );
}
