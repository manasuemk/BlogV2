import { getAllPosts, getAllCategories } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "All posts — thoughts on building, learning, and life.",
};

export default function WritingPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <div style={{ maxWidth: 768, margin: "0 auto", padding: "4rem 1.5rem" }}>
      <div style={{ marginBottom: "4rem" }} className="animate-fade-up">
        <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(232,87,42,0.8)" }}>
          All Writing
        </span>
        <h1 style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700, color: "#1a1a2e", marginTop: "0.5rem", marginBottom: "0.75rem", letterSpacing: "-0.03em" }}>
          The Archive
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#6b6b7b", lineHeight: 1.65, maxWidth: 400 }}>
          Everything I've written — sorted by recency. No newsletter, no paywall.
        </p>
      </div>

      {categories.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.5rem", alignItems: "center" }} className="animate-fade-up delay-100">
          <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "#6b6b7b", marginRight: "0.25rem" }}>Browse:</span>
          {categories.map((cat) => (
            <span key={cat} style={{
              fontSize: "0.75rem", fontWeight: 500, padding: "0.3rem 0.75rem", borderRadius: 999,
              background: "rgba(0,0,0,0.05)", color: "#1a1a2e", textTransform: "capitalize" as const, cursor: "default",
            }}>
              {cat}
            </span>
          ))}
        </div>
      )}

      <p style={{ fontSize: "0.875rem", color: "#6b6b7b", marginBottom: "0.5rem" }} className="animate-fade-up delay-200">
        {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>

      <div>
        {posts.map((post, i) => (
          <PostCard key={post.slug} post={post} index={i} />
        ))}
      </div>
    </div>
  );
}
