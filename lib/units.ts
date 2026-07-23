export type DistanceUnit = "yards" | "meters";

const YARDS_TO_METERS = 0.9144;

// All distances are stored in the database in yards.
// This converts to whichever unit the user wants to see.
export function formatDistance(yards: number, unit: DistanceUnit): string {
  if (unit === "meters") {
    const meters = Math.round(yards * YARDS_TO_METERS);
    return `${meters} m`;
  }
  return `${yards} yds`;
}