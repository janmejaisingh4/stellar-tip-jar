"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex h-screen items-center justify-center px-6">
      <div className="rounded-xl border border-red-600 p-8 text-center">
        <h2 className="text-2xl font-bold text-red-500">
          Something went wrong
        </h2>

        <p className="mt-4 text-slate-400">
          {error.message}
        </p>

        <button
          onClick={reset}
          className="mt-6 rounded bg-red-600 px-5 py-2"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}