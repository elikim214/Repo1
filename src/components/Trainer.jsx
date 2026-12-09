import { useMemo, useState } from 'react';
import { COURSES, courseById, lineById } from '../content/courses/index.js';
import { DIFFICULTIES, nextStep, lineStars, levelProgress } from '../domain/progress.js';
import { speak, stopSpeaking } from '../domain/speech.js';
import { playSfx } from '../audio/sfx.js';
import LineRunner from './LineRunner.jsx';
import { Stars, Bar, STAGE_LABEL } from './bits.jsx';

const QUEST_TEXT = {
  stages2: 'Complete 2 stages', xp100: 'Earn 100 XP', flawless1: 'Flawless stage',
  stages4: 'Complete 4 stages', review1: 'Pass a spaced review',
};

export default function Trainer({ session, state, dispatch, nav }) {
  const { mode, queue } = session;
  const diff = DIFFICULTIES[state.difficulty];
  const isRun = mode === 'gauntlet' || mode === 'blitz'; // one continuous run over every line
  const isQueue = mode === 'review' || isRun;
  const [qi, setQi] = useState(0);
  const [attemptNo, setAttemptNo] = useState(0);
  const [carryLives, setCarryLives] = useState(mode === 'gauntlet' ? Math.max(diff.lives, 2) + 1 : diff.lives);
  const [progress, setProgress] = useState({ ply: 0, total: 1, lives: carryLives });
  const clockTotal = useMemo(() => {
    if (mode !== 'blitz') return 0;
    const moves = queue.reduce((n, q) => n + lineById(q.courseId, q.lineId).plies.filter((p) => p.isPlayer).length, 0);
    return moves * diff.blitzSeconds * 1000;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [carryClock, setCarryClock] = useState(clockTotal);
  const [result, setResult] = useState(null);
  const [tally, setTally] = useState({ xp: 0, passed: 0, failed: 0 });

  const item = queue[qi];
  const line = lineById(item.courseId, item.lineId);
  const course = courseById(item.courseId);
  const usesLives = mode === 'test' || mode === 'review' || mode === 'gauntlet';
  const voice = { enabled: state.settings.voice, rate: state.settings.rate, voiceURI: state.settings.voiceURI };
  const isLast = qi === queue.length - 1;

  function finish({ won, mistakes, lives, missed, clock = 0, timeout = false }) {
    let rewards = { xp: 0, achievements: [], quests: [], levelUp: null };
    if (isRun) {
      if (won && !isLast) {
        setCarryLives(lives);
        setCarryClock(clock);
        setQi(qi + 1);
        setAttemptNo(attemptNo + 1);
        playSfx('correct', state.settings.sfx);
        return;
      }
      if (won) rewards = dispatch(mode === 'blitz' ? { type: 'BLITZ_WON', courseId: session.courseId, timeLeft: clock } : { type: 'GAUNTLET_WON', courseId: session.courseId });
    } else if (won) {
      rewards = dispatch({ type: 'STAGE_PASSED', lineId: line.id, stage: mode, mistakes });
    } else {
      dispatch({ type: 'STAGE_FAILED', lineId: line.id, stage: mode, mistakes });
    }
    playSfx(won ? 'win' : 'lose', state.settings.sfx);
    const said = won
      ? mode === 'blitz' ? 'You beat the clock.' : mistakes === 0 && mode !== 'learn' ? 'Flawless. Line complete.' : 'Line complete. Well played.'
      : timeout ? 'Out of time.' : 'Out of lives. Let us look at that one again.';
    speak(said, voice);
    setTally((t) => ({ xp: t.xp + rewards.xp, passed: t.passed + (won ? 1 : 0), failed: t.failed + (won ? 0 : 1) }));
    setResult({ won, mistakes, rewards, missed, clock, timeout });
  }

  const after = useMemo(() => {
    if (!result) return null;
    const single = { courseId: course.id, lineId: line.id };
    const retry = () => { setResult(null); setCarryLives(mode === 'gauntlet' ? Math.max(diff.lives, 2) + 1 : diff.lives); setCarryClock(clockTotal); setQi(isRun ? 0 : qi); setAttemptNo(attemptNo + 1); };
    const toCourse = { label: 'Back to course', run: () => nav.go({ name: 'course', courseId: course.id }) };
    if (!result.won) {
      if (mode === 'review' && !isLast) return [{ label: 'Next review', primary: true, run: () => { setResult(null); setQi(qi + 1); setAttemptNo(attemptNo + 1); } }, toCourse];
      return [
        { label: 'Try again', primary: true, run: retry },
        !isRun && { label: 'Practise in drill', run: () => nav.startSession({ mode: 'drill', queue: [single] }) },
        toCourse,
      ].filter(Boolean);
    }
    if (mode === 'learn') return [{ label: 'Now drill it', primary: true, run: () => nav.startSession({ mode: 'drill', queue: [single] }) }, toCourse];
    if (mode === 'drill') return [{ label: 'Take the memory test', primary: true, run: () => nav.startSession({ mode: 'test', queue: [single] }) }, toCourse];
    if (mode === 'review' && !isLast) return [{ label: 'Next review', primary: true, run: () => { setResult(null); setQi(qi + 1); setAttemptNo(attemptNo + 1); } }];
    if (mode === 'test' || isRun) {
      // Stay in this quest: its next unfinished line, then its boss challenges, and only then the campaign.
      const step = nextStep(state, COURSES, { courseId: course.id, afterLineId: line.id });
      const startStep = (st) => nav.startSession({ mode: st.stage, queue: [{ courseId: st.course.id, lineId: st.line.id }] });
      const runAll = (m) => nav.startSession({ mode: m, courseId: course.id, queue: course.lines.map((l) => ({ courseId: course.id, lineId: l.id })).sort(() => Math.random() - 0.5) });
      if (step?.course.id === course.id) {
        return [{ label: `Next: ${STAGE_LABEL[step.stage]} · ${step.line.name}`, primary: true, run: () => startStep(step) }, toCourse];
      }
      if (!state.crowns[course.id]) return [{ label: 'Enter the Gauntlet', primary: true, run: () => runAll('gauntlet') }, toCourse];
      if (!state.blitz[course.id]) return [{ label: 'Final challenge: Blitz Finale', primary: true, run: () => runAll('blitz') }, toCourse];
      if (step) {
        return [{ label: `Next quest: ${step.course.title}`, primary: true, run: () => startStep(step) }, toCourse];
      }
    }
    return [{ label: 'Back to quests', primary: true, run: () => nav.go({ name: 'home' }) }, toCourse];
  }, [result]); // eslint-disable-line react-hooks/exhaustive-deps

  const hideName = isRun && !result;
  const secs = Math.max(0, Math.ceil((progress.clock ?? carryClock) / 1000));
  const mmss = (t) => `${Math.floor(t / 1000 / 60)}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`;
  const lp = levelProgress(state.xp);

  return (
    <main className="screen trainer">
      <header className="trainer-top">
        <button className="btn ghost" onClick={() => nav.go({ name: 'course', courseId: course.id })} aria-label="Leave">✕</button>
        <div className="trainer-title">
          <div className="eyebrow">
            {course.title} · {STAGE_LABEL[mode]}
            {isQueue ? ` ${qi + 1}/${queue.length}` : ''}
          </div>
          <strong>{hideName ? 'Which line will it be?' : line.name}</strong>
        </div>
        {mode !== 'blitz' && (
        <div className="voice-controls">
          {state.settings.voice && (
            <button className="btn small" onClick={stopSpeaking} title="Stop the coach talking and carry on">
              Skip <span aria-hidden="true">⏭</span>
            </button>
          )}
          <button
            className="btn small"
            aria-label={state.settings.voice ? 'Turn the voice off' : 'Turn the voice on'}
            title={state.settings.voice ? 'Turn the voice off' : 'Turn the voice on'}
            onClick={() => {
              stopSpeaking();
              dispatch({ type: 'SETTINGS_CHANGED', settings: { voice: !state.settings.voice } });
            }}
          >
            <span aria-hidden="true">{state.settings.voice ? '🔊' : '🔇'}</span>
          </button>
        </div>
        )}
        {mode === 'blitz' && (
          <div className={secs <= 10 ? 'clock low' : 'clock'} role="timer" aria-label={`${secs} seconds left`}>
            {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}
          </div>
        )}
        {usesLives && (
          <div className="lives" aria-label={`${progress.lives} lives left`}>
            {'♥'.repeat(Math.max(0, progress.lives))}
            <span className="lost">{'♥'.repeat(Math.max(0, carryLivesMax(mode, diff) - progress.lives))}</span>
          </div>
        )}
      </header>
      <Bar pct={progress.ply / progress.total} tone="green" />

      <LineRunner
        key={`${qi}-${attemptNo}`}
        line={line}
        course={course}
        mode={mode}
        diff={diff}
        settings={state.settings}
        livesStart={carryLives}
        clockStart={carryClock}
        onFinish={finish}
        onProgress={setProgress}
      />

      {result && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="result card">
            <div className="result-mark" aria-hidden="true">{result.won ? (mode === 'gauntlet' ? '👑' : mode === 'blitz' ? '⚡' : '★') : result.timeout ? '⏱' : '♟'}</div>
            <h2>
              {result.won
                ? mode === 'gauntlet' ? 'Gauntlet won' : mode === 'blitz' ? 'You beat the clock' : result.mistakes === 0 && mode !== 'learn' ? 'Flawless' : `${STAGE_LABEL[mode]} complete`
                : result.timeout ? 'Out of time' : 'Out of lives'}
            </h2>
            <p className="muted">{isRun ? course.title : line.name}</p>
            {mode === 'blitz' && result.won && (
              <p><strong>{mmss(result.clock)}</strong> left on the clock · best {mmss(state.blitz[course.id]?.best ?? result.clock)}</p>
            )}
            {!isRun && <Stars count={lineStars(state, line.id)} size="lg" />}
            {result.won ? (
              <>
                <div className="xp-gain">+{result.rewards.xp} XP</div>
                <Bar pct={lp.pct} />
                <div className="muted small">{lp.title} · level {lp.level}</div>
                {result.rewards.levelUp && <div className="pill gold">Level up! You reached level {result.rewards.levelUp}</div>}
                {result.rewards.quests.map((q) => <div key={q} className="pill green">Daily quest done: {QUEST_TEXT[q] ?? q}</div>)}
                {result.rewards.achievements.map((a) => <div key={a.id} className="pill gold">{a.icon} {a.name}</div>)}
                <p className="recap"><strong>What you practised.</strong> {line.goal}</p>
              </>
            ) : (
              result.missed && (
                <p className="recap">
                  <strong>The move was {result.missed.san}.</strong> {result.missed.note.why}
                </p>
              )
            )}
            {isQueue && isLast && mode === 'review' && (
              <p className="muted small">Session: {tally.passed} passed, {tally.failed} to revisit, +{tally.xp} XP</p>
            )}
            <div className="result-actions">
              {after.map((a) => (
                <button key={a.label} className={a.primary ? 'btn primary big' : 'btn'} onClick={a.run}>{a.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function carryLivesMax(mode, diff) {
  return mode === 'gauntlet' ? Math.max(diff.lives, 2) + 1 : diff.lives;
}
