import { ACHIEVEMENTS, levelProgress } from '../domain/progress.js';
import { COURSES } from '../content/courses/index.js';
import { PlayerBadge } from './bits.jsx';

export default function Trophies({ state }) {
  const earned = ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length;
  const lp = levelProgress(state.xp);
  const mastered = COURSES.flatMap((c) => c.lines).filter((l) => (state.lines[l.id]?.stars ?? 0) >= 3).length;
  const stats = [
    ['Total XP', state.xp],
    ['Rank', `${lp.title} (level ${lp.level})`],
    ['Lines mastered', `${mastered} / ${COURSES.flatMap((c) => c.lines).length}`],
    ['Stages completed', state.stats.stages],
    ['Flawless runs', state.stats.flawless],
    ['Reviews passed', state.stats.reviews],
    ['Crowns', Object.keys(state.crowns).length],
    ['Blitz finales beaten', Object.keys(state.blitz).length],
    ['Day streak', state.streak.count],
  ];
  return (
    <main className="screen">
      <header className="topbar"><h1 className="brand">Trophies</h1></header>
      <PlayerBadge state={state} />
      <h3 className="section-title">Achievements · {earned} of {ACHIEVEMENTS.length}</h3>
      <div className="trophy-grid">
        {ACHIEVEMENTS.map((a) => {
          const got = !!state.achievements[a.id];
          return (
            <div key={a.id} className={got ? 'trophy got' : 'trophy'}>
              <span className="trophy-icon" aria-hidden="true">{got ? a.icon : '?'}</span>
              <strong>{a.name}</strong>
              <span className="muted small">{a.text}</span>
            </div>
          );
        })}
      </div>
      <h3 className="section-title">Stats</h3>
      <div className="card stats">
        {stats.map(([k, v]) => (
          <div key={k} className="stat"><span className="muted">{k}</span><strong>{v}</strong></div>
        ))}
      </div>
    </main>
  );
}
