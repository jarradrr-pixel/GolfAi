"use client";

import { useUnit } from "@/context/UnitContext";

export default function UnitToggle() {
  const { unit, setUnit } = useUnit();

  return (
    <div className="inline-flex rounded-lg border border-gray-300 p-1 text-sm">
      <button
        onClick={() => setUnit("yards")}
        className={`rounded-md px-3 py-1 font-medium transition ${
          unit === "yards"
            ? "bg-green-600 text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        Yards
      </button>
      <button
        onClick={() => setUnit("meters")}
        className={`rounded-md px-3 py-1 font-medium transition ${
          unit === "meters"
            ? "bg-green-600 text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`}
      >
        Meters
      </button>
    </div>
  );
}