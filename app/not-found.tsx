import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center px-4">
      <section className="mb-28 mt-10 max-w-xl text-center">
        <h1 className="section-title text-2xl sm:text-3xl font-semibold mb-4">
          Page not found
        </h1>
        <p className="text-[color:var(--muted)] mb-8">
          The page you are looking for does not exist.
        </p>
        <Link href="/" className="btn-primary inline-flex px-7 py-3">
          Back to home
        </Link>
      </section>
    </main>
  );
}
