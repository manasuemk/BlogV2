import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

const categoryStyle: Record<string, { background: string; color: string }> = {
  life:     { background: "#d1fae5", color: "#065f46" },
  thoughts: { background: "#ede9fe", color: "#5b21b6" },
  building: { background: "#dbeafe", color: "#1e40af" },
  general:  { background: "#ffedd5", color: "#9a3412" },
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });
  const cat = categoryStyle[post.category] || categoryStyle.general;

  return (
    <article style={{ maxWidth: 768, margin: "0 auto", padding: "3rem 1.5rem 5rem" }}>
      {/* Back */}
      <Link href="/writing" className="animate-fade-in" style={{
        display: "inline-flex", alignItems: "center", gap: "0.5rem",
        fontSize: "0.875rem", color: "#6b6b7b", textDecoration: "none",
        marginBottom: "3rem", transition: "color 0.15s",
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M12 7H2M7 12l-5-5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All writing
      </Link>

      {/* Header */}
      <header style={{ marginBottom: "3rem" }} className="animate-fade-up">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" as const }}>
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

        <h1 style={{
          fontFamily: "'Lora', Georgia, serif",
          fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700,
          color: "#1a1a2e", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "1rem",
        }}>
          {post.title}
        </h1>

        {post.subtitle && (
          <p style={{ fontSize: "1.15rem", color: "#6b6b7b", fontStyle: "italic", lineHeight: 1.6, fontWeight: 300 }}>
            {post.subtitle}
          </p>
        )}

        {post.tags?.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.5rem", marginTop: "1.25rem" }}>
            {post.tags.map((tag) => (
              <span key={tag} style={{
                fontSize: "0.75rem", fontWeight: 500, padding: "0.25rem 0.65rem",
                borderRadius: 999, background: "rgba(0,0,0,0.05)", color: "#6b6b7b",
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Divider */}
      <div className="animate-fade-in delay-200" style={{
        height: 1,
        background: "linear-gradient(to right, rgba(232,87,42,0.4), rgba(232,87,42,0.1), transparent)",
        marginBottom: "3rem",
      }} />

      {/* Content */}
      <div
        className="post-content animate-fade-up delay-300"
        dangerouslySetInnerHTML={{ __html: post.content || "" }}
      />

      {/* Footer */}
      <div className="animate-fade-up delay-400" style={{
        marginTop: "4rem", paddingTop: "2.5rem",
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}>
        <p style={{ fontSize: "0.875rem", color: "#6b6b7b", marginBottom: "1.25rem" }}>
          Thanks for reading. If this resonated, I'd love to hear from you.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" as const }}>
          <Link href="/writing" style={{ fontSize: "0.875rem", fontWeight: 500, color: "#6b6b7b", textDecoration: "none" }}>
            ← Back to all posts
          </Link>
          <span style={{ color: "rgba(107,107,123,0.3)" }}>|</span>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
            style={{ fontSize: "0.875rem", fontWeight: 500, color: "#e8572a", textDecoration: "underline" }}>
            Share on Twitter
          </a>
        </div>
      </div>
    </article>
  );
}
