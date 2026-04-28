import { BackgroundAttribute } from "./types";

export function getEnterScore(
  backgroundAttribute: BackgroundAttribute,
  schedule: number,
  weatherTag: number,
  sunTag: number,
  currentMonth: number,
) {
  const weatherFactor = Number(
    backgroundAttribute.weather_tags.includes(weatherTag),
  );
  const sunFactor = Number(backgroundAttribute.sun_tags.includes(sunTag));
  let seasonFactor = 0;

  if (backgroundAttribute.end_month >= backgroundAttribute.start_month) {
    seasonFactor = Number(
      backgroundAttribute.end_month >= currentMonth ||
        backgroundAttribute.start_month <= currentMonth,
    );
  } else {
    seasonFactor = Number(
      backgroundAttribute.end_month <= currentMonth ||
        backgroundAttribute.start_month >= currentMonth,
    );
  }

  const scheduleFactor = Number(backgroundAttribute.schedule === schedule);

  const enterFactor = weatherFactor * sunFactor * seasonFactor * scheduleFactor;

  return enterFactor;
}
