import Link from "next/link";
import type { Post } from "@/lib/posts";

const categoryStyle: Record<string, { background: string; color: string }> = {
  life:     { background: "#d1fae5", color: "#065f46" },
  thoughts: { background: "#ede9fe", color: "#5b21b6" },
  building: { background: "#dbeafe", color: "#1e40af" },
  general:  { background: "#ffedd5", color: "#9a3412" },
};

export default function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
  const cat = categoryStyle[post.category] || categoryStyle.general;
  const delay = `${index * 0.08}s`;

  return (
    <Link href={`/writing/${post.slug}`} className="post-card-link animate-fade-up"
      style={{ display: "block", textDecoration: "none", animationDelay: delay }}>
      <article className="post-card" style={{ padding: "2rem 0", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem", flexWrap: "wrap" as const }}>
          <span style={{
            fontSize: "0.7rem", fontWeight: 600, padding: "0.25rem 0.65rem",
            borderRadius: 999, textTransform: "capitalize" as const,
            background: cat.background, color: cat.color,
          }}>
            {post.category}
          </span>
          <span style={{ fontSize: "0.75rem", color: "#6b6b7b" }}>{formattedDate}</span>
          <span style={{ fontSize: "0.75rem", color: "#6b6b7b" }}>·</span>
          <span style={{ fontSize: "0.75rem", color: "#6b6b7b" }}>{post.readingTime}</span>
        </div>

        <h2 className="post-card-title" style={{
          fontFamily: "'Lora', Georgia, serif", fontWeight: 700, fontSize: "1.4rem",
          color: "#1a1a2e", marginBottom: "0.4rem", lineHeight: 1.3, letterSpacing: "-0.01em",
        }}>
          {post.title}
        </h2>

        {post.subtitle && (
          <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "#6b6b7b", marginBottom: "0.6rem", fontStyle: "italic" }}>
            {post.subtitle}
          </p>
        )}

        <p style={{ fontSize: "0.9375rem", color: "#6b6b7b", lineHeight: 1.65,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" }}>
          {post.excerpt}
        </p>

        <span className="post-card-cta" style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", marginTop: "1rem", fontSize: "0.875rem", fontWeight: 500, color: "#e8572a" }}>
          Read post
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </article>
    </Link>
  );
}
