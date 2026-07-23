export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Golf AI
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Your AI-powered golf coach ? analyze your swing, track your rounds,
          and lower your handicap.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700">
            Get Started
          </button>
          <button className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50">
            Learn More
          </button>
        </div>
      </div>
    </main>
  );
}
