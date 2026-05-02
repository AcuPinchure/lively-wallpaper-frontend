import useScenarioStore from "@/store/useScenarioStore";
import { BACKGROUND_DATA, SPRITE_DATA } from "../constants";
import getRandomInt from "../randomInt";
import { getEnterScore as getBackgroundEnterScore } from "./backgroundScheduler";
import { getEnterScore as getSpriteEnterScore } from "./spriteScheduler";

export function decideSpriteAndBackground(
  schedule: number|null,
  currMonth: number|null,
  temperature: number|null,
  weather: number|null,
  sun: number|null,
) {
  const {
    setCurrentDress,
    setCurrentBackground,
  } = useScenarioStore.getState();

  if (
    schedule === null ||
    currMonth === null ||
    temperature === null ||
    weather === null ||
    sun === null
  ) {
    return;
  }

  let bestBgScore = 0;
  let bestBgIds: number[] = [];
  for (const bg of Object.values(BACKGROUND_DATA)) {
    const score = getBackgroundEnterScore(
      bg,
      schedule,
      weather,
      sun,
      currMonth,
    );
    if (score > bestBgScore) {
      bestBgScore = score;
      bestBgIds = [bg.id];
    } else if (score === bestBgScore && score > 0) {
      bestBgIds.push(bg.id);
    }
  }
  if (bestBgIds.length > 0) {
    setCurrentBackground(bestBgIds[getRandomInt(bestBgIds.length - 1)]);
  }

  let bestSpScore = 0;
  let bestSpIds: number[] = [];
  for (const sp of Object.values(SPRITE_DATA)) {
    const score = getSpriteEnterScore(sp, schedule, temperature, currMonth);
    if (score > bestSpScore) {
      bestSpScore = score;
      bestSpIds = [sp.id];
    } else if (score === bestSpScore && score > 0) {
      bestSpIds.push(sp.id);
    }
  }
  if (bestSpIds.length > 0) {
    setCurrentDress(bestSpIds[getRandomInt(bestSpIds.length - 1)]);
  }
}
