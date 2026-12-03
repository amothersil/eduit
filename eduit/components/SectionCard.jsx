"use client";

import Link from "next/link";
import ProgressBar from "./ProgressBar";
import { useProgress } from "./ProgressProvider";

export default function SectionCard({ section }) {
  const { done } = useProgress();
  const completed = section.lessons.filter((l) => done[l.id]).length;

  return (
    <article className="card section-card" style={{ "--accent": section.color }}>
      <div className="icon" aria-hidden="true">
        {section.icon}
      </div>
      <h3>{section.title}</h3>
      <p>{section.tagline}</p>
      <ProgressBar
        completed={completed}
        total={section.lessons.length}
        label={`${section.title} progress`}
        color={section.color}
      />
      <Link className="button" href={`/section/${section.slug}`}>
        {completed === 0 ? "Start learning" : completed === section.lessons.length ? "Review section" : "Continue"}
      </Link>
    </article>
  );
}
