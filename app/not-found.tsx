import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="label text-accent">Error 404</p>
        <h1 className="mt-4 font-display text-[28vw] leading-none md:text-[14vw]">LOST?</h1>
        <p className="mt-4 text-muted">This page doesn’t exist — but your next project could.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-lime px-6 py-3 font-semibold text-ink">
          Back home
        </Link>
      </div>
    </main>
  );
}
