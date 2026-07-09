export default function Loading() {
  return (
    <main className="flex h-screen items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent" />

        <p className="mt-6 text-lg">
          Loading Stellar Tip Jar...
        </p>
      </div>
    </main>
  );
}