import type { DailyTemperature } from "./apis/types";
import {
  BACKGROUND_DATA,
  LOCATION_DATA,
  SCHEDULE_TAG_DATA,
  SPRITE_DATA,
  TEMPERATURE_DATA,
} from "./constants";

// --- Location helpers ---

export function getLocationById(id: number) {
  return LOCATION_DATA[id.toString()];
}

export function getLocationNameById(id: number): string {
  return LOCATION_DATA[id.toString()].name;
}

export function getLocationByName(name: string) {
  return Object.values(LOCATION_DATA).find((loc) => loc.name === name)!;
}

export function getLocationIdByName(name: string): number {
  return getLocationByName(name).id;
}

/**
 * Returns child locations one level deeper than parentPath.
 * - parentPath = "" -> returns root locations (no "/" in name)
 * - parentPath = "nijigasaki" -> returns "nijigasaki/home", "nijigasaki/park", etc.
 */
export function getLocationChildren(parentPath: string) {
  const parentDepth = parentPath === "" ? 0 : parentPath.split("/").length;
  return Object.values(LOCATION_DATA).filter((loc) => {
    const locDepth = loc.name.split("/").length;
    if (parentPath === "") {
      return locDepth === 1;
    }
    return (
      loc.name.startsWith(parentPath + "/") && locDepth === parentDepth + 1
    );
  });
}

// --- Background helpers ---

export function getBackgroundById(id: number) {
  return BACKGROUND_DATA[id.toString()];
}

export function getBackgroundsByLocationId(locationId: number) {
  return Object.values(BACKGROUND_DATA).filter(
    (bg) => bg.location === locationId,
  );
}

// --- Sprite helpers ---

export function getSpriteById(id: number) {
  return SPRITE_DATA[id.toString()];
}

export function getSpritesByScheduleTag(scheduleTagId: number) {
  return Object.values(SPRITE_DATA).filter((sprite) =>
    sprite.schedule.includes(scheduleTagId),
  );
}

export function getSpritesByScheduleAndTemp(
  scheduleTagId: number,
  tempTagId: number,
) {
  return Object.values(SPRITE_DATA).filter(
    (sprite) =>
      sprite.schedule.includes(scheduleTagId) &&
      sprite.temperature.includes(tempTagId),
  );
}

// --- Tag name helpers ---

export function getTemperatureName(id: number): string {
  return TEMPERATURE_DATA[id.toString()].name;
}

export function getScheduleTagName(id: number): string {
  return SCHEDULE_TAG_DATA[id.toString()].name;
}

export function resolveScheduleAlias(id: number): number {
  return SCHEDULE_TAG_DATA[id.toString()]?.alias_of ?? id;
}

// --- OpenWeather → tag converters ---

// 1=clear, 2=cloud, 3=rain, 4=snow (see docs/json_data/weatherTags.json)
export function getWeatherTagId(weatherId: number): number {
  if (weatherId === 800 || weatherId === 801 || weatherId === 802) return 1;
  const firstDigit = Math.floor(weatherId / 100);
  if (firstDigit === 2 || firstDigit === 3 || firstDigit === 5) return 3;
  if (firstDigit === 6) return 4;
  return 2;
}

// 1=炎熱(hot), 2=溫暖(warm), 3=涼爽(cool), 4=寒冷(cold)
export function getTemperatureTagId(temp: DailyTemperature): number {
  const avg = (temp.min + temp.max) / 2;
  if (avg < 12) return 4;
  if (avg < 20) return 3;
  if (avg < 28) return 2;
  return 1;
}
