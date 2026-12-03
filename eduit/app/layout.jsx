import Link from "next/link";
import "./globals.css";
import { ProgressProvider } from "../components/ProgressProvider";
import { sections } from "../data/sections";

export const metadata = {
  title: "EduIT - Learn IT, step by step",
  description: "Beginner-friendly lessons in IT basics, cybersecurity and cloud computing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ProgressProvider>
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">
                Edu<span>IT</span>
              </Link>
              <nav aria-label="Main">
                {sections.map((s) => (
                  <Link key={s.slug} href={`/section/${s.slug}`}>
                    {s.title}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="container">{children}</main>
          <footer className="site-footer">
            <div className="container">EduIT · Learn at your own pace. Your progress is saved in this browser.</div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
