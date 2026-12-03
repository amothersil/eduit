"use client";

import ProgressBar from "./ProgressBar";
import { useProgress } from "./ProgressProvider";
import { allLessonIds } from "../data/sections";

export default function OverallProgress() {
  const { done, reset } = useProgress();
  const completed = allLessonIds.filter((id) => done[id]).length;

  return (
    <div className="panel">
      <ProgressBar completed={completed} total={allLessonIds.length} label="Your overall progress" />
      {completed > 0 && (
        <button type="button" className="link-button" onClick={reset}>
          Reset my progress
        </button>
      )}
    </div>
  );
}
