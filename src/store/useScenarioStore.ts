import { create } from "zustand";
import { ScenarioStore } from "./types";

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
  updateScenario: () => set({ updateTime: Date.now() }),
  setCurrentDress: (dress) => set({ currDress: dress }),
  setCurrentBackground: (background) => set({ currBackground: background }),
  setDressOverwrite: (dress) => set({ dressOverwrite: dress }),
  setBackgroundOverwrite: (background) =>
    set({ backgroundOverwrite: background }),
}));

export default useScenarioStore;
