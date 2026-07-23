"use client";

import UnitToggle from "@/components/UnitToggle";
import { useUnit } from "@/context/UnitContext";
import { formatDistance } from "@/lib/units";

export default function HomePage() {
  const { unit } = useUnit();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Golf AI
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Your AI-powered golf coach ? analyze your rounds and lower your
          handicap.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <UnitToggle />
          <p className="text-sm text-gray-500">
            Example: Hole 12 is {formatDistance(486, unit)}
          </p>
        </div>
      </div>
    </main>
  );
}
