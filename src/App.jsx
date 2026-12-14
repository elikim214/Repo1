import { useCallback, useEffect, useRef, useState } from 'react';
import { COURSES } from './content/courses/index.js';
import { loadState, saveState, reduce, rewardsBetween } from './domain/progress.js';
import { playSfx, unlockAudio } from './audio/sfx.js';
import { stopSpeaking } from './domain/speech.js';
import { connectCloud, mergeProgress } from './domain/cloud.js';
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
  // Cloud save status: 'checking' | 'synced' | 'local' (no cloud here) | 'error'
  const [sync, setSync] = useState('checking');
  const cloud = useRef({ client: null, ready: false, timer: null, saving: false, dirty: false });

  const pushToCloud = useCallback(() => {
    const c = cloud.current;
    if (!c.client || !c.ready) return;
    clearTimeout(c.timer);
    c.timer = setTimeout(async () => {
      if (c.saving) { c.dirty = true; return; }
      c.saving = true;
      try {
        await c.client.save(stateRef.current);
        setSync('synced');
      } catch {
        setSync('error');
      }
      c.saving = false;
      if (c.dirty) { c.dirty = false; pushToCloud(); }
    }, 1200);
  }, []);

  // On start, fetch the saved progress, merge it with this device's, and only then allow writes.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const client = await connectCloud();
      if (cancelled) return;
      if (!client) { setSync('local'); return; }
      cloud.current.client = client;
      try {
        const saved = await client.load();
        if (cancelled) return;
        const merged = mergeProgress(stateRef.current, saved);
        stateRef.current = merged;
        setState(merged);
        saveState(storage, merged);
        cloud.current.ready = true;
        setSync('synced');
        pushToCloud();
      } catch {
        if (!cancelled) setSync('error');
      }
    })();
    return () => { cancelled = true; };
  }, [pushToCloud]);

  const dispatch = useCallback((event) => {
    const before = stateRef.current;
    const after = reduce(before, { now: Date.now(), ...event }, COURSES);
    stateRef.current = after;
    setState(after);
    saveState(storage, after);
    pushToCloud();
    const rewards = rewardsBetween(before, after);
    if (rewards.achievements.length) {
      playSfx('trophy', after.settings.sfx);
      const fresh = rewards.achievements.map((a) => ({ key: `${a.id}-${Date.now()}`, ...a }));
      setToasts((t) => [...t, ...fresh]);
      setTimeout(() => setToasts((t) => t.filter((x) => !fresh.includes(x))), 4500);
    }
    return rewards;
  }, [pushToCloud]);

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
  else if (view.name === 'settings') screen = <Settings state={state} dispatch={dispatch} sync={sync} />;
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
