"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/writing", label: "Writing" },
    { href: "/about", label: "About" },
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      backdropFilter: "blur(12px)",
      backgroundColor: "rgba(250,249,246,0.85)",
      borderBottom: "1px solid rgba(0,0,0,0.06)"
    }}>
      <nav style={{ maxWidth: 768, margin: "0 auto", padding: "0 1.5rem", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 600, fontSize: "1.2rem", color: "#1a1a2e", textDecoration: "none", letterSpacing: "-0.02em" }}
          className="hover-accent">
          manas.life
        </Link>

        {/* Desktop */}
        <div className="nav-desktop">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: "0.875rem",
                fontWeight: 500,
                textDecoration: "none",
                color: pathname === href ? "#e8572a" : "#6b6b7b",
                transition: "color 0.15s",
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          style={{ background: "none", border: "none", cursor: "pointer", padding: 8, color: "#6b6b7b" }}
          className="nav-mobile-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {open ? (
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <>
                <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", background: "#faf9f6", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              style={{ fontSize: "0.875rem", fontWeight: 500, textDecoration: "none", color: pathname === href ? "#e8572a" : "#6b6b7b" }}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
