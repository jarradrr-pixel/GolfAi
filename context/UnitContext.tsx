"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { DistanceUnit } from "@/lib/units";

interface UnitContextValue {
  unit: DistanceUnit;
  setUnit: (unit: DistanceUnit) => void;
}

const UnitContext = createContext<UnitContextValue | undefined>(undefined);

const STORAGE_KEY = "golf-ai-distance-unit";

export function UnitProvider({ children }: { children: React.ReactNode }) {
  const [unit, setUnitState] = useState<DistanceUnit>("yards");

  // On first load in the browser, restore the user's saved preference
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "yards" || saved === "meters") {
      setUnitState(saved);
    }
  }, []);

  function setUnit(newUnit: DistanceUnit) {
    setUnitState(newUnit);
    localStorage.setItem(STORAGE_KEY, newUnit);
  }

  return (
    <UnitContext.Provider value={{ unit, setUnit }}>
      {children}
    </UnitContext.Provider>
  );
}

// Any component can call useUnit() to read/change the current preference
export function useUnit() {
  const context = useContext(UnitContext);
  if (!context) {
    throw new Error("useUnit must be used within a UnitProvider");
  }
  return context;
}