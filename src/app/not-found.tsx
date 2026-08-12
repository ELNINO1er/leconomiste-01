import Link from "next/link";

// Global fallback for unmatched routes outside the [locale] segment.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body
        style={{
          fontFamily: "Georgia, serif",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
          color: "#1a1a1a",
          margin: 0,
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p style={{ color: "#c4001d", fontWeight: 700, letterSpacing: "0.14em", fontSize: 12 }}>
            L&rsquo;ÉCONOMISTE
          </p>
          <h1 style={{ fontSize: "5rem", margin: "0.5rem 0", fontWeight: 700 }}>404</h1>
          <p style={{ color: "#6b6b6b", maxWidth: 420, margin: "0 auto 1.5rem" }}>
            Page introuvable / Page not found.
          </p>
          <Link
            href="/"
            style={{
              display: "inline-block",
              background: "#c4001d",
              color: "#fff",
              padding: "0.75rem 1.5rem",
              borderRadius: 999,
              textDecoration: "none",
              fontFamily: "system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Accueil / Home
          </Link>
        </div>
      </body>
    </html>
  );
}
