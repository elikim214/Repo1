import { useCallback, useEffect, useRef, useState } from 'react';
import { COURSES } from './content/courses/index.js';
import { loadState, saveState, reduce, rewardsBetween } from './domain/progress.js';
import { playSfx, unlockAudio } from './audio/sfx.js';
import { stopSpeaking } from './domain/speech.js';
import Home from './components/Home.jsx';
import CourseView from './components/CourseView.jsx';
import Trainer from './components/Trainer.jsx';
import Trophies from './components/Trophies.jsx';
import Settings from './components/Settings.jsx';
import Onboarding from './components/Onboarding.jsx';

const storage = typeof window !== 'undefined' ? window.localStorage : null;
let sessionCounter = 0;

export default function App() {
  const [state, setState] = useState(() => loadState(storage));
  const stateRef = useRef(state);
  const [view, setView] = useState({ name: 'home' });
  const [toasts, setToasts] = useState([]);

  const dispatch = useCallback((event) => {
    const before = stateRef.current;
    const after = reduce(before, { now: Date.now(), ...event }, COURSES);
    stateRef.current = after;
    setState(after);
    saveState(storage, after);
    const rewards = rewardsBetween(before, after);
    if (rewards.achievements.length) {
      playSfx('trophy', after.settings.sfx);
      const fresh = rewards.achievements.map((a) => ({ key: `${a.id}-${Date.now()}`, ...a }));
      setToasts((t) => [...t, ...fresh]);
      setTimeout(() => setToasts((t) => t.filter((x) => !fresh.includes(x))), 4500);
    }
    return rewards;
  }, []);

  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  const go = useCallback((next) => {
    stopSpeaking();
    setView(next);
    window.scrollTo(0, 0);
  }, []);

  const startSession = useCallback(
    (session) => {
      sessionCounter += 1;
      go({ name: 'train', session: { ...session, key: sessionCounter } });
    },
    [go],
  );

  const nav = { go, startSession };
  let screen;
  if (!state.onboarded) screen = <Onboarding state={state} dispatch={dispatch} />;
  else if (view.name === 'train') {
    screen = (
      <Trainer
        key={view.session.key}
        session={view.session}
        state={state}
        dispatch={dispatch}
        nav={nav}
      />
    );
  } else if (view.name === 'course') screen = <CourseView courseId={view.courseId} state={state} nav={nav} />;
  else if (view.name === 'trophies') screen = <Trophies state={state} />;
  else if (view.name === 'settings') screen = <Settings state={state} dispatch={dispatch} />;
  else screen = <Home state={state} nav={nav} />;

  const showTabs = state.onboarded && view.name !== 'train';
  return (
    <div className="app">
      {screen}
      {showTabs && (
        <nav className="tabs" aria-label="Main">
          {[
            ['home', '♞', 'Quests'],
            ['trophies', '🏆', 'Trophies'],
            ['settings', '⚙', 'Settings'],
          ].map(([name, icon, label]) => (
            <button
              key={name}
              className={view.name === name || (name === 'home' && view.name === 'course') ? 'tab active' : 'tab'}
              onClick={() => go({ name })}
            >
              <span aria-hidden="true">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
      )}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.key}>
            <span className="toast-icon" aria-hidden="true">{t.icon}</span>
            <div>
              <strong>Achievement unlocked</strong>
              <div>{t.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
