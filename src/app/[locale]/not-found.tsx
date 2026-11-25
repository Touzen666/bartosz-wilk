import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-paper px-5 py-24 text-ink">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm tracking-[0.16em] text-ember uppercase">404</p>
        <h1 className="mt-4 font-display text-5xl tracking-tight">
          Nie ma takiej strony.
        </h1>
        <p className="mt-3 text-lg text-muted">This page does not exist.</p>
        <div className="mt-8 flex gap-6 font-mono text-sm tracking-[0.14em]">
          <Link href="/pl" className="text-ember hover:underline">
            PL
          </Link>
          <Link href="/en" className="text-ember hover:underline">
            EN
          </Link>
        </div>
      </div>
    </main>
  );
}
