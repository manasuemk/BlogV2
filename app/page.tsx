import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.slice(0, 3);

  return (
    <div style={{ maxWidth: 768, margin: "0 auto", padding: "4rem 1.5rem" }}>
      {/* Hero */}
      <section style={{ marginBottom: "5rem" }} className="animate-fade-up">
        <span style={{ display: "inline-block", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(232,87,42,0.8)", marginBottom: "1rem" }}>
          The Journey
        </span>
        <h1 style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "clamp(2.5rem,6vw,3.75rem)", fontWeight: 700, color: "#1a1a2e", lineHeight: 1.15, letterSpacing: "-0.03em", marginBottom: "1.25rem" }}>
          Hi, I'm{" "}
          <span style={{ color: "#e8572a" }}>Manas.</span>
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#6b6b7b", lineHeight: 1.7, maxWidth: 480, fontWeight: 300 }}>
          I build things, break things, and write about what I learn. This is my corner of the internet for documenting the journey — honestly, imperfectly, in real time.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginTop: "2rem", flexWrap: "wrap" as const }}>
          <Link href="/writing" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "#e8572a", color: "#fff", fontSize: "0.875rem", fontWeight: 600,
            padding: "0.625rem 1.25rem", borderRadius: 999, textDecoration: "none",
            transition: "background 0.15s",
          }}>
            Read the blog
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
          <Link href="/about" style={{ fontSize: "0.875rem", fontWeight: 500, color: "#6b6b7b", textDecoration: "none" }}>
            About me →
          </Link>
        </div>
      </section>

      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }} className="animate-fade-up delay-200">
        <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b6b7b", whiteSpace: "nowrap" as const }}>
          Recent Writing
        </span>
        <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.07)" }} />
        <Link href="/writing" style={{ fontSize: "0.75rem", color: "#e8572a", fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" as const }}>
          All posts →
        </Link>
      </div>

      {/* Posts */}
      <div>
        {featured.map((post, i) => (
          <PostCard key={post.slug} post={post} index={i} />
        ))}
      </div>

      {posts.length > 3 && (
        <div style={{ marginTop: "2.5rem", textAlign: "center" }} className="animate-fade-up delay-500">
          <Link href="/writing" style={{
            fontSize: "0.875rem", fontWeight: 500, color: "#6b6b7b", textDecoration: "none",
            border: "1px solid rgba(0,0,0,0.12)", padding: "0.6rem 1.5rem", borderRadius: 999,
            display: "inline-block", transition: "border-color 0.15s",
          }}>
            View all {posts.length} posts
          </Link>
        </div>
      )}
    </div>
  );
}
