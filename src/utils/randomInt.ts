import nthDayOfYear from "./nthDayOfYear";

/**
 * Returns today's day-of-year modulo `x + 1`, yielding an integer in
 * the inclusive range [0, x].
 */
export default function getRandomInt(x: number): number {
  return nthDayOfYear(new Date().toISOString()) % (x + 1);
}
