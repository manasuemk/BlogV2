import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "A bit about Manas.",
};

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 768, margin: "0 auto", padding: "4rem 1.5rem" }}>
      <div className="animate-fade-up">
        <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(232,87,42,0.8)" }}>
          About
        </span>
        <h1 style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700, color: "#1a1a2e", marginTop: "0.5rem", marginBottom: "2.5rem", letterSpacing: "-0.03em" }}>
          Hey, I'm Manas.
        </h1>
      </div>

      <div className="post-content animate-fade-up delay-100">
        <p>
          I'm a builder, learner, and occasional overthinker based in India. This blog
          is my public notebook — a place to work through ideas, document projects,
          and share what I'm learning.
        </p>
        <p>
          I started <strong>manas.life</strong> because I wanted a record of becoming.
          Not the highlight reel, but the actual process — with the wrong turns, the
          slow days, and the small wins that don't fit in a tweet.
        </p>
        <h2>What I'm into</h2>
        <p>
          I spend most of my time building software, reading about startups and
          systems, and trying to understand how good work actually gets done.
          Occasionally I write about all of the above.
        </p>
        <p>
          Outside of that: good coffee, long walks, and conversations that go
          somewhere unexpected.
        </p>
        <h2>Get in touch</h2>
        <p>
          The best way to reach me is on{" "}
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>.
          I'm also on{" "}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>{" "}
          if you want to see what I'm building.
        </p>
      </div>

      <div style={{ marginTop: "3rem" }} className="animate-fade-up delay-300">
        <Link href="/writing" style={{
          display: "inline-flex", alignItems: "center", gap: "0.5rem",
          background: "#e8572a", color: "#fff", fontSize: "0.875rem", fontWeight: 600,
          padding: "0.625rem 1.25rem", borderRadius: 999, textDecoration: "none",
        }}>
          Read my writing →
        </Link>
      </div>
    </div>
  );
}
