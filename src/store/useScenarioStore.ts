import { create } from "zustand";
import { ScenarioStore } from "./types";
import { SCHEDULE_DATA } from "@/utils/constants";
import getRandomInt from "@/utils/randomInt";
import { fetchWeather } from "@/utils/apis/openWeatherAPI";
import type { WeatherInfo } from "@/utils/apis/types";
import {
  getBackgroundById,
  getLocationById,
  getTemperatureTagId,
  getWeatherTagId,
} from "@/utils/dataHelpers";

const WEATHER_THROTTLE_MS = 60 * 60 * 1000;
const WEATHER_CACHE_KEY = "weatherCache";
const UPDATE_TIME_KEY = "updateTime";

const initData = JSON.parse(localStorage.getItem("initStore")!)
  .scenario as Omit<
  ScenarioStore,
  | "updateScenario"
  | "setCurrentDress"
  | "setCurrentBackground"
  | "setDressOverwrite"
  | "setBackgroundOverwrite"
>;

const useScenarioStore = create<ScenarioStore>((set, get) => ({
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
  updateScenario: async () => {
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

    const nowMs = now.getTime();
    const lastUpdate = Number(localStorage.getItem(UPDATE_TIME_KEY) ?? "0");
    const cachedRaw = localStorage.getItem(WEATHER_CACHE_KEY);

    let weatherData: { info: WeatherInfo; updateTime: number } | null = null;
    let apiResult: "ok" | "skipped" | "failed" = "skipped";
    if (cachedRaw && nowMs - lastUpdate < WEATHER_THROTTLE_MS) {
      weatherData = {
        info: JSON.parse(cachedRaw) as WeatherInfo,
        updateTime: lastUpdate,
      };
    } else {
      const { currBackground } = get();
      if (currBackground !== null) {
        const bg = getBackgroundById(currBackground);
        const loc = getLocationById(bg.location);
        try {
          const info = await fetchWeather(Number(loc.lat), Number(loc.lng));
          localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(info));
          localStorage.setItem(UPDATE_TIME_KEY, String(nowMs));
          weatherData = { info, updateTime: nowMs };
          apiResult = "ok";
        } catch {
          apiResult = "failed";
        }
      }
    }

    if (weatherData === null) {
      set({ schedule, currMonth });
      return apiResult;
    }

    const riseM = timeToMinutes(weatherData.info.sunrise);
    const setM = timeToMinutes(weatherData.info.sunset);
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

    const temperature = getTemperatureTagId(weatherData.info.temperature);
    const weather = getWeatherTagId(weatherData.info.curr_weather);

    set({
      schedule,
      currMonth,
      temperature,
      weather,
      sun,
      updateTime: weatherData.updateTime,
    });
    return apiResult;
  },
  setCurrentDress: (dress) => set({ currDress: dress }),
  setCurrentBackground: (background) => set({ currBackground: background }),
  setDressOverwrite: (dress) => set({ dressOverwrite: dress }),
  setBackgroundOverwrite: (background) =>
    set({ backgroundOverwrite: background }),
}));

export default useScenarioStore;
