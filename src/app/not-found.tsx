import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="pl">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#f3efe6",
          color: "#1c1915",
          fontFamily: "Georgia, serif",
        }}
      >
        <main style={{ maxWidth: 720, margin: "0 auto", padding: "6rem 1.25rem" }}>
          <p style={{ letterSpacing: "0.16em", textTransform: "uppercase", color: "#9a3412" }}>
            404
          </p>
          <h1 style={{ fontSize: "3rem", fontWeight: 500, margin: "1rem 0 0" }}>
            Nie ma takiej strony.
          </h1>
          <p style={{ fontSize: "1.15rem" }}>This page does not exist.</p>
          <p>
            <Link href="/pl">PL</Link>
            {" · "}
            <Link href="/en">EN</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
