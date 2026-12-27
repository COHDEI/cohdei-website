"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          background: "#072954",
          color: "#FFFFFF",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
          <h1>COHDEI couldn’t load.</h1>
          <p>Please try again, or return to the homepage.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "2rem" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "2.75rem",
                padding: "0 1.25rem",
                border: 0,
                borderRadius: "0.7rem",
                background: "#FFFFFF",
                color: "#072954",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => window.location.assign("/")}
              style={{
                minHeight: "2.75rem",
                padding: "0 1.25rem",
                border: 0,
                background: "transparent",
                color: "inherit",
                textDecoration: "underline",
                font: "inherit",
                cursor: "pointer",
              }}
            >
              Return home
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
