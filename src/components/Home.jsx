import { COURSES } from '../content/courses/index.js';
import {
  nextStep, dueReviews, dailyQuests, dayOf, courseUnlocked, courseComplete, courseStars,
} from '../domain/progress.js';
import { PlayerBadge, Bar, STAGE_LABEL } from './bits.jsx';

export default function Home({ state, nav }) {
  const now = Date.now();
  const step = nextStep(state, COURSES, { courseId: state.lastCourse });
  const due = dueReviews(state, COURSES, now);
  const quests = dailyQuests(state, dayOf(now), due.length > 0 || state.daily.reviews > 0);
  const families = [...new Set(COURSES.map((c) => c.family))];

  return (
    <main className="screen">
      <header className="topbar">
        <h1 className="brand">Gambit Quest</h1>
      </header>
      <PlayerBadge state={state} />

      {step ? (
        <section className="card quest-main">
          <div className="eyebrow">Main quest</div>
          <h2>{step.course.title}</h2>
          <p>
            {STAGE_LABEL[step.stage]}: <strong>{step.line.name}</strong>
          </p>
          <p className="muted">{step.line.goal}</p>
          <button
            className="btn primary big"
            onClick={() => nav.startSession({ mode: step.stage, queue: [{ courseId: step.course.id, lineId: step.line.id }] })}
          >
            Continue
          </button>
        </section>
      ) : (
        <section className="card quest-main">
          <div className="eyebrow">Main quest</div>
          <h2>Every course mastered</h2>
          <p className="muted">Keep your openings sharp with reviews and gauntlets.</p>
        </section>
      )}

      {due.length > 0 && (
        <section className="card review-card">
          <div>
            <div className="eyebrow">Spaced review</div>
            <strong>{due.length} {due.length === 1 ? 'line is' : 'lines are'} due</strong>
            <p className="muted small">Replaying a line just before you forget it is what makes it stick.</p>
          </div>
          <button className="btn" onClick={() => nav.startSession({ mode: 'review', queue: due.slice(0, 8) })}>
            Review
          </button>
        </section>
      )}

      <section>
        <h3 className="section-title">Daily quests</h3>
        <div className="card quests">
          {quests.map((q) => (
            <div key={q.id} className={q.done ? 'quest done' : 'quest'}>
              <div className="quest-text">
                <span>{q.done ? '✓ ' : ''}{q.text}</span>
                <span className="muted small">+{q.xp} XP</span>
              </div>
              <Bar pct={q.done ? 1 : q.value / q.goal} tone="green" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="section-title">Quest map</h3>
        {families.map((family) => (
          <div key={family} className="family">
            <div className="family-name">{family}</div>
            <div className="course-grid">
              {COURSES.filter((c) => c.family === family).map((course) => {
                const unlocked = courseUnlocked(state, course, COURSES);
                const complete = courseComplete(state, course);
                const stars = courseStars(state, course);
                const needs = course.requires.map((id) => COURSES.find((c) => c.id === id)?.title).filter(Boolean);
                return (
                  <button
                    key={course.id}
                    className={`course-card ${unlocked ? '' : 'locked'} ${complete ? 'complete' : ''}`}
                    disabled={!unlocked}
                    onClick={() => nav.go({ name: 'course', courseId: course.id })}
                  >
                    <span className="course-icon" aria-hidden="true">{unlocked ? course.icon : '🔒'}</span>
                    <span className="course-body">
                      <strong>
                        {course.title} {state.crowns[course.id] ? '👑' : ''}
                      </strong>
                      <span className="muted small">
                        {unlocked
                          ? `Play as ${course.side} · ${course.lines.length} lines`
                          : `Master ${needs.join(' and ')} to unlock`}
                      </span>
                      {unlocked && (
                        <span className="course-progress">
                          <Bar pct={stars / (course.lines.length * 3)} />
                          <span className="small">{stars}/{course.lines.length * 3} ★</span>
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
