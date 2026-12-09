import { courseById } from '../content/courses/index.js';
import { lineStars, stageUnlocked, courseComplete, STAGES, DIFFICULTIES } from '../domain/progress.js';
import { Stars, STAGE_LABEL, STAGE_BLURB } from './bits.jsx';

export default function CourseView({ courseId, state, nav }) {
  const course = courseById(courseId);
  const complete = courseComplete(state, course);
  const start = (mode, lineId) => nav.startSession({ mode, queue: [{ courseId, lineId }] });
  const run = (mode) => {
    const queue = course.lines.map((l) => ({ courseId, lineId: l.id })).sort(() => Math.random() - 0.5);
    nav.startSession({ mode, queue, courseId });
  };
  const gauntlet = () => run('gauntlet');
  const playerMoves = course.built.reduce((n, l) => n + l.plies.filter((p) => p.isPlayer).length, 0);
  const blitzTotal = playerMoves * DIFFICULTIES[state.difficulty].blitzSeconds;
  const best = state.blitz[courseId]?.best;
  const clockText = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec) % 60).padStart(2, '0')}`;

  return (
    <main className="screen">
      <header className="topbar">
        <button className="btn ghost" onClick={() => nav.go({ name: 'home' })}>← Quests</button>
      </header>
      <section className="course-head">
        <div className="course-icon big" aria-hidden="true">{course.icon}</div>
        <div>
          <div className="eyebrow">{course.family} · you play {course.side}</div>
          <h1>{course.title}</h1>
          <p className="lead">{course.tagline}</p>
        </div>
      </section>
      <section className="card">
        <div className="eyebrow">The big idea</div>
        <p>{course.bigIdea}</p>
      </section>

      <h3 className="section-title">Variations</h3>
      {course.lines.map((line, i) => {
        const stars = lineStars(state, line.id);
        return (
          <section key={line.id} className="card line-card">
            <div className="line-head">
              <div>
                <strong>{i + 1}. {line.name}</strong>
                <p className="muted small">{line.goal}</p>
              </div>
              <Stars count={stars} />
            </div>
            <div className="stage-row">
              {STAGES.map((stage, si) => {
                const open = stageUnlocked(state, line.id, stage);
                const next = si === stars;
                return (
                  <button
                    key={stage}
                    className={`btn stage ${next ? 'primary' : ''}`}
                    disabled={!open}
                    title={STAGE_BLURB[stage]}
                    onClick={() => start(stage, line.id)}
                  >
                    {open ? '' : '🔒 '}{STAGE_LABEL[stage]}{si < stars ? ' ✓' : ''}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className={`card gauntlet ${complete ? '' : 'locked'}`}>
        <div>
          <div className="eyebrow">Boss battle {state.crowns[courseId] ? '· crown earned 👑' : ''}</div>
          <strong>The Gauntlet</strong>
          <p className="muted small">
            Every variation in random order. Your opponent chooses which line to play and you are not told
            which. Win to earn the crown.
          </p>
        </div>
        <button className="btn primary" disabled={!complete} onClick={gauntlet}>
          {complete ? 'Enter' : '🔒 Master all lines'}
        </button>
      </section>

      <section className={`card gauntlet ${complete ? '' : 'locked'}`}>
        <div>
          <div className="eyebrow">
            Final challenge {best != null ? `· beaten with ${clockText(best / 1000)} to spare ⚡` : ''}
          </div>
          <strong>Blitz Finale</strong>
          <p className="muted small">
            Every variation back to back, against the clock: {clockText(blitzTotal)} for {playerMoves} moves.
            Your clock only runs on your turn, and a wrong move costs five seconds. No voice, no hints.
          </p>
        </div>
        <button className="btn primary" disabled={!complete} onClick={() => run('blitz')}>
          {complete ? 'Start' : '🔒 Master all lines'}
        </button>
      </section>
    </main>
  );
}
