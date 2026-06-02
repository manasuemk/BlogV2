import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "3rem", paddingBottom: "3rem", marginTop: "5rem" }}>
      <div style={{ maxWidth: 768, margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "1.5rem" }}>
          <div>
            <Link href="/" style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600, color: "#1a1a2e", textDecoration: "none" }}>
              manas.life
            </Link>
            <p style={{ fontSize: "0.875rem", color: "#6b6b7b", marginTop: "0.25rem" }}>Documenting the journey.</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            {[
              { href: "https://twitter.com", label: "Twitter", external: true },
              { href: "https://github.com", label: "GitHub", external: true },
              { href: "/about", label: "About", external: false },
            ].map(({ href, label, external }) =>
              external ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: "0.875rem", color: "#6b6b7b", textDecoration: "none" }}>{label}</a>
              ) : (
                <Link key={label} href={href} style={{ fontSize: "0.875rem", color: "#6b6b7b", textDecoration: "none" }}>{label}</Link>
              )
            )}
          </div>
        </div>
        <p style={{ fontSize: "0.75rem", color: "rgba(107,107,123,0.6)", marginTop: "2rem" }}>
          © {new Date().getFullYear()} Manas. Built with Next.js & deployed on Vercel.
        </p>
      </div>
    </footer>
  );
}
