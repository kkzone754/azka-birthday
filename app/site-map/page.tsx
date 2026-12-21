import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Site Map | Azka // The Sharp Mind",
  description: "Explore the chapters in Azka's interactive birthday experience.",
};

const chapters = [
  ["Opening", "opening"],
  ["The Mind", "mind"],
  ["Curiosity", "curiosity"],
  ["The Builder", "builder"],
  ["Explore", "explore"],
  ["Building Ideas", "ideas"],
  ["The Way You Think", "thinking"],
  ["A Little Something I Noticed", "noticed"],
  ["The Future", "future"],
  ["Birthday Message", "birthday-message"],
] as const;

export default function SiteMapPage() {
  return (
    <main className="html-sitemap">
      <div className="html-sitemap-inner">
        <a className="sitemap-back" href="/">← Back to the experience</a>
        <p className="eyebrow">AZKA // THE SHARP MIND</p>
        <h1>Explore the experience.</h1>
        <p className="sitemap-intro">
          A chapter guide to this small digital world — built around curiosity,
          learning, ideas, and the way a sharp mind keeps exploring.
        </p>
        <nav aria-label="Birthday experience site map">
          <ol>
            {chapters.map(([label, id]) => (
              <li key={id}><a href={`/#${id}`}>{label}</a></li>
            ))}
          </ol>
        </nav>
        <p className="sitemap-note">
          Open the experience on the home page first. Chapter links then take you
          directly to the selected part.
        </p>
      </div>
    </main>
  );
}
