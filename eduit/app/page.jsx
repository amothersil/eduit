import OverallProgress from "../components/OverallProgress";
import SectionCard from "../components/SectionCard";
import { sections } from "../data/sections";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>
          Learn IT, <span>step by step.</span>
        </h1>
        <p>
          Short, friendly lessons for absolute beginners. Pick a section, finish lessons at your own pace and watch
          your progress grow.
        </p>
      </section>

      <OverallProgress />

      <h2 className="section-heading">Choose a learning path</h2>
      <div className="grid">
        {sections.map((section) => (
          <SectionCard key={section.slug} section={section} />
        ))}
      </div>
    </>
  );
}
