import { useEffect, useState } from 'react';
import { DIFFICULTIES, isUnlockCode } from '../domain/progress.js';
import { listVoices, speak, speechSupported } from '../domain/speech.js';

const SYNC_TEXT = {
  checking: ['Checking for saved progress…', 'muted'],
  synced: ['Saved to your Claude account. Your progress follows you between visits and devices.', 'ok'],
  local: ['Saved on this device only, in this browser.', 'muted'],
  error: ['Could not reach your saved progress just now. Playing from this device; it will not be overwritten.', 'error'],
};

export default function Settings({ state, dispatch, sync = 'local' }) {
  const { settings } = state;
  const [voices, setVoices] = useState(() => listVoices());
  const [confirming, setConfirming] = useState(false);
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState(false);
  const redeem = (e) => {
    e.preventDefault();
    if (isUnlockCode(code)) {
      dispatch({ type: 'CODE_REDEEMED', code });
      setCode('');
      setCodeError(false);
    } else setCodeError(true);
  };
  const set = (patch) => dispatch({ type: 'SETTINGS_CHANGED', settings: patch });

  useEffect(() => {
    if (!speechSupported()) return undefined;
    const update = () => setVoices(listVoices());
    window.speechSynthesis.addEventListener('voiceschanged', update);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', update);
  }, []);

  const sample = (patch = {}) =>
    speak('Develop the knight to its best square. It guards the centre and clears the way to castle.', {
      ...settings, ...patch, enabled: true, interrupt: true,
    });

  return (
    <main className="screen">
      <header className="topbar"><h1 className="brand">Settings</h1></header>

      <h3 className="section-title">Difficulty</h3>
      <div className="choices">
        {Object.entries(DIFFICULTIES).map(([id, d]) => (
          <button
            key={id}
            className={state.difficulty === id ? 'choice selected' : 'choice'}
            onClick={() => dispatch({ type: 'DIFFICULTY_SET', difficulty: id })}
          >
            <strong>{d.label}</strong>
            <span>{d.blurb}</span>
          </button>
        ))}
      </div>

      <h3 className="section-title">Coach voice</h3>
      <div className="card form">
        <label className="toggle">
          <input type="checkbox" checked={settings.voice} onChange={(e) => set({ voice: e.target.checked })} />
          Spoken coaching
        </label>
        {!speechSupported() && <p className="muted small">This browser has no built-in speech. Text coaching still works.</p>}
        {voices.length > 0 && (
          <label className="field">
            Voice
            <select
              value={settings.voiceURI ?? ''}
              onChange={(e) => {
                set({ voiceURI: e.target.value || null });
                sample({ voiceURI: e.target.value || null });
              }}
            >
              <option value="">Best available</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </label>
        )}
        <label className="field">
          Speed: {settings.rate.toFixed(1)}×
          <input
            type="range" min="0.7" max="1.5" step="0.1" value={settings.rate}
            onChange={(e) => set({ rate: Number(e.target.value) })}
            onPointerUp={(e) => sample({ rate: Number(e.currentTarget.value) })}
          />
        </label>
        <button className="btn" onClick={() => sample()}>Play a sample</button>
        <label className="toggle">
          <input type="checkbox" checked={settings.sfx} onChange={(e) => set({ sfx: e.target.checked })} />
          Sound effects
        </label>
      </div>

      <h3 className="section-title">Progress</h3>
      <div className="card form">
        {settings.unlockAll ? (
          <div className="confirm">
            <span><strong>All quests unlocked.</strong> Courses can be played in any order.</span>
            <button className="btn small" onClick={() => set({ unlockAll: false })}>Lock again</button>
          </div>
        ) : (
          <form className="field" onSubmit={redeem}>
            <label htmlFor="unlock-code">Unlock code</label>
            <div className="code-row">
              <input
                id="unlock-code" type="text" value={code} autoComplete="off" autoCapitalize="characters"
                spellCheck="false" placeholder="Enter code"
                onChange={(e) => { setCode(e.target.value); setCodeError(false); }}
              />
              <button className="btn" type="submit" disabled={!code.trim()}>Unlock</button>
            </div>
            <span className={codeError ? 'small error' : 'muted small'} role={codeError ? 'alert' : undefined}>
              {codeError ? 'That code is not valid.' : 'A code opens every quest without mastering the earlier ones.'}
            </span>
          </form>
        )}
        {confirming ? (
          <div className="confirm">
            <span>Erase all XP, stars and achievements?</span>
            <button className="btn danger" onClick={() => { dispatch({ type: 'RESET' }); setConfirming(false); }}>Erase</button>
            <button className="btn" onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        ) : (
          <button className="btn" onClick={() => setConfirming(true)}>Reset progress</button>
        )}
        <p className={`small ${SYNC_TEXT[sync][1]}`} role="status">{SYNC_TEXT[sync][0]}</p>
      </div>
    </main>
  );
}
