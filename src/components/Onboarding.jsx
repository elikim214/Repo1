import { DIFFICULTIES } from '../domain/progress.js';
import { speak } from '../domain/speech.js';
import { unlockAudio } from '../audio/sfx.js';

export default function Onboarding({ state, dispatch }) {
  const start = () => {
    unlockAudio();
    speak('Welcome to Gambit Quest. I will tell you why every move is played.', { enabled: state.settings.voice });
    dispatch({ type: 'ONBOARDED' });
  };
  return (
    <main className="screen onboarding">
      <div className="hero-mark" aria-hidden="true">♞</div>
      <h1>Gambit Quest</h1>
      <p className="lead">
        Learn the great chess openings move by move. Your coach shows each move, says it out loud, and always
        explains <em>why</em>.
      </p>
      <h2>How much chess do you know?</h2>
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
      <label className="toggle">
        <input
          type="checkbox"
          checked={state.settings.voice}
          onChange={(e) => dispatch({ type: 'SETTINGS_CHANGED', settings: { voice: e.target.checked } })}
        />
        Spoken coaching
      </label>
      <button className="btn primary big" onClick={start}>Start your first quest</button>
      <p className="muted small">You can change all of this later in Settings.</p>
    </main>
  );
}
