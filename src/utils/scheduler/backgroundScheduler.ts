import { BackgroundItem } from "../types";
import { SCHEDULE_TAG_DATA } from "../constants";

export function getEnterScore(
  backgroundAttribute: BackgroundItem,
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

  if (
    backgroundAttribute.start_month === 0 ||
    backgroundAttribute.end_month === 0
  ) {
    seasonFactor = 1;
  } else if (backgroundAttribute.end_month >= backgroundAttribute.start_month) {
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

  const scheduleFactor = Number(
    SCHEDULE_TAG_DATA[schedule.toString()]?.backgrounds.includes(
      backgroundAttribute.id,
    ),
  );

  const enterFactor = weatherFactor * sunFactor * seasonFactor * scheduleFactor;

  return enterFactor;
}
