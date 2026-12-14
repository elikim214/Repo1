import { levelProgress } from '../domain/progress.js';

export function Stars({ count, max = 3, size = 'md' }) {
  return (
    <span className={`stars stars-${size}`} aria-label={`${count} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < count ? 'star on' : 'star'} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export function Bar({ pct, tone = 'gold' }) {
  return (
    <div className={`bar bar-${tone}`}>
      <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(1, pct)) * 100}%` }} />
    </div>
  );
}

export function PlayerBadge({ state }) {
  const lp = levelProgress(state.xp);
  return (
    <div className="player">
      <div className="player-rank" aria-hidden="true">{lp.icon}</div>
      <div className="player-main">
        <div className="player-line">
          <strong>{lp.title}</strong>
          <span className="muted">Level {lp.level}</span>
          <span className="streak" title="Day streak">🔥 {state.streak.count}</span>
        </div>
        <Bar pct={lp.pct} />
        <div className="muted small">{state.xp - lp.floor} / {lp.ceil - lp.floor} XP to level {lp.level + 1}</div>
      </div>
    </div>
  );
}

export const STAGE_LABEL = {
  learn: 'Learn',
  drill: 'Drill',
  test: 'Test',
  review: 'Review',
  gauntlet: 'Gauntlet',
  blitz: 'Blitz',
};
export const STAGE_BLURB = {
  learn: 'Guided: arrows and voice show every move and why.',
  drill: 'Play it yourself. Hints appear if you slip.',
  test: 'From memory. No hints, limited lives.',
};
