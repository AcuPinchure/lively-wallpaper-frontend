import { SpriteItem } from "../types";
import { resolveScheduleAlias } from "../dataHelpers";

export function getEnterScore(
  spriteAttribute: SpriteItem,
  schedule: number,
  temperatureTag: number,
  currentMonth: number,
) {
  const temperatureFactor = Number(
    spriteAttribute.temperature.includes(temperatureTag),
  );
  let seasonFactor = 0;

  if (spriteAttribute.start_month === 0 || spriteAttribute.end_month === 0) {
    seasonFactor = 1;
  } else if (spriteAttribute.end_month >= spriteAttribute.start_month) {
    seasonFactor = Number(
      spriteAttribute.end_month >= currentMonth ||
        spriteAttribute.start_month <= currentMonth,
    );
  } else {
    seasonFactor = Number(
      spriteAttribute.end_month <= currentMonth ||
        spriteAttribute.start_month >= currentMonth,
    );
  }

  const resolvedSchedule = resolveScheduleAlias(schedule);
  const scheduleFactor = Number(
    spriteAttribute.schedule.includes(resolvedSchedule),
  );

  const enterFactor = temperatureFactor * seasonFactor * scheduleFactor;

  return enterFactor;
}
