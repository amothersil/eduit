"use client";

import ProgressBar from "./ProgressBar";
import { useProgress } from "./ProgressProvider";

export default function SectionLessons({ section }) {
  const { done, toggle } = useProgress();
  const completed = section.lessons.filter((l) => done[l.id]).length;

  return (
    <>
      <div className="panel">
        <ProgressBar
          completed={completed}
          total={section.lessons.length}
          label={`${section.title} progress`}
          color={section.color}
        />
        {completed === section.lessons.length && (
          <p className="congrats">🎉 Section complete. Great work!</p>
        )}
      </div>

      <ol className="lesson-grid">
        {section.lessons.map((lesson, index) => {
          const isDone = Boolean(done[lesson.id]);
          return (
            <li key={lesson.id} className={`card lesson-card${isDone ? " is-done" : ""}`} style={{ "--accent": section.color }}>
              <div className="lesson-top">
                <span className="lesson-number">Lesson {index + 1}</span>
                <span className="badge">{lesson.level}</span>
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <div className="lesson-bottom">
                <span className="muted">⏱ {lesson.minutes} min</span>
                <button
                  type="button"
                  className={isDone ? "button secondary" : "button"}
                  aria-pressed={isDone}
                  onClick={() => toggle(lesson.id)}
                >
                  {isDone ? "✓ Completed" : "Mark as complete"}
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
