"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-col items-center px-4">
      <section className="mb-28 mt-10 max-w-xl text-center">
        <h1 className="section-title text-2xl sm:text-3xl font-semibold mb-4">
          Something went wrong
        </h1>
        <p className="text-[color:var(--muted)] mb-8">
          Please try again. If the problem continues, reload the page.
        </p>
        <button type="button" onClick={reset} className="btn-primary px-7 py-3">
          Try again
        </button>
      </section>
    </main>
  );
}
