"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          background: "#04152D",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "6rem 1.5rem" }}>
          <h1>Something went wrong.</h1>
          <p>Please try again, or return to the homepage.</p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: "2.75rem",
              marginTop: "1.5rem",
              padding: "0 1.25rem",
              border: 0,
              borderRadius: "0.7rem",
              background: "#FFFFFF",
              color: "#04152D",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
