import Link from "next/link";
import { notFound } from "next/navigation";
import SectionLessons from "../../../components/SectionLessons";
import { getSection, sections } from "../../../data/sections";

export function generateStaticParams() {
  return sections.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const section = getSection(slug);
  return { title: section ? `${section.title} - EduIT` : "EduIT" };
}

export default async function SectionPage({ params }) {
  const { slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();

  return (
    <>
      <Link href="/" className="back-link">
        ← All sections
      </Link>
      <section className="section-hero" style={{ "--accent": section.color }}>
        <div className="icon" aria-hidden="true">
          {section.icon}
        </div>
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </section>
      <SectionLessons section={section} />
    </>
  );
}
