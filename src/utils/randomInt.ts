export default function getRandomInt(x: number): number {
  if (x < 0) {
    throw new Error("Input must be a non-negative integer.");
  }
  return Math.floor(Math.random() * (x + 1));
}
