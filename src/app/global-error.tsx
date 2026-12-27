"use client";

import { brand } from "@/config/brand";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en-GB">
      <head>
        <title>Page unavailable | COHDEI</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          background: brand.white,
          color: brand.purple,
          fontFamily: "Inter, sans-serif",
          lineHeight: 1.5,
        }}
      >
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
          <h1 style={{ fontFamily: "Montserrat, sans-serif", lineHeight: 1.1 }}>
            COHDEI couldn’t load.
          </h1>
          <p>Please try again, or return to the homepage.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "2rem" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "2.75rem",
                padding: "0 1rem",
                border: 0,
                borderRadius: "0.7rem",
                background: brand.purple,
                color: brand.white,
                font: "650 0.9375rem/1.4 Inter, sans-serif",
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
                padding: "0 1rem",
                border: 0,
                background: "transparent",
                color: "inherit",
                font: "650 0.9375rem/1.4 Inter, sans-serif",
                cursor: "pointer",
              }}
            >
              Return home <span aria-hidden="true">→</span>
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
