import { create } from "zustand";
import { ScenarioStore } from "./types";
import { SCHEDULE_DATA } from "@/utils/constants";
import getRandomInt from "@/utils/randomInt";

const initData = JSON.parse(localStorage.getItem("initStore")!)
  .scenario as Omit<
  ScenarioStore,
  | "updateScenario"
  | "setCurrentDress"
  | "setCurrentBackground"
  | "setDressOverwrite"
  | "setBackgroundOverwrite"
>;

const useScenarioStore = create<ScenarioStore>((set) => ({
  schedule: initData.schedule,
  currMonth: initData.currMonth,
  temperature: initData.temperature,
  weather: initData.weather,
  sun: initData.sun,
  updateTime: initData.updateTime,
  currDress: initData.currDress,
  dressOverwrite: initData.dressOverwrite,
  currBackground: initData.currBackground,
  backgroundOverwrite: initData.backgroundOverwrite,
  updateScenario: () => {
    const sunRise = "06:00";
    const sunSet = "18:00";
    const SUN_TAG_RISE = 1;
    const SUN_TAG_DAY = 2;
    const SUN_TAG_SET = 3;
    const SUN_TAG_NIGHT = 4;

    const timeToMinutes = (time: string): number => {
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m;
    };

    const now = new Date();
    const day = now.getDay();
    const isHoliday = day === 0 || day === 6;
    const currMinutes = now.getHours() * 60 + now.getMinutes();

    const matches = Object.values(SCHEDULE_DATA).filter((item) => {
      if (item.is_holiday !== isHoliday) return false;
      const startM = timeToMinutes(item.start_time);
      const endM = timeToMinutes(item.end_time);
      return currMinutes >= startM && currMinutes <= endM;
    });

    let schedule: number | null = null;
    if (matches.length > 0) {
      const picked = matches[getRandomInt(matches.length - 1)];
      schedule = picked.schedule_tag;
    }

    const currMonth = now.getMonth() + 1;

    const riseM = timeToMinutes(sunRise);
    const setM = timeToMinutes(sunSet);
    let sun: number;
    if (currMinutes >= riseM - 60 && currMinutes <= riseM + 60) {
      sun = SUN_TAG_RISE;
    } else if (currMinutes >= setM - 60 && currMinutes <= setM + 60) {
      sun = SUN_TAG_SET;
    } else if (currMinutes > riseM + 60 && currMinutes < setM - 60) {
      sun = SUN_TAG_DAY;
    } else {
      sun = SUN_TAG_NIGHT;
    }

    set({
      schedule,
      currMonth,
      temperature: initData.temperature,
      weather: initData.weather,
      sun,
      updateTime: Date.now(),
    });
  },
  setCurrentDress: (dress) => set({ currDress: dress }),
  setCurrentBackground: (background) => set({ currBackground: background }),
  setDressOverwrite: (dress) => set({ dressOverwrite: dress }),
  setBackgroundOverwrite: (background) =>
    set({ backgroundOverwrite: background }),
}));

export default useScenarioStore;
