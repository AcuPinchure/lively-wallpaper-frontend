export default function nthDayOfYear(dateStr: string): number {
  const date = new Date(dateStr); // Parse the date (e.g., "2024-12-05")
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date string provided");
  }

  const startOfYear = new Date(date.getFullYear(), 0, 1); // January 1st of the same year
  // Calculate the difference in milliseconds and convert to days
  const dayOfYear =
    Math.floor(
      (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;
  return dayOfYear;
}
