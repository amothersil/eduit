import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Page not found</h1>
      <p>That lesson section doesn't exist.</p>
      <Link className="button" href="/">
        Back to EduIT
      </Link>
    </section>
  );
}
