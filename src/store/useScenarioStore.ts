import { create } from "zustand";
import { ScenarioStore } from "./types";

const useScenarioStore = create<ScenarioStore>((set) => ({
  schedule: null,
  season: null,
  temperature: null,
  updateTime: 0,
  currDress: null,
  dressOverwrite: null,
  currBackground: null,
  backgroundOverwrite: null,
  updateScenario: () => set({ updateTime: Date.now() }),
  setCurrentDress: (dress) => set({ currDress: dress }),
  setCurrentBackground: (background) => set({ currBackground: background }),
  setDressOverwrite: (dress) => set({ dressOverwrite: dress }),
  setBackgroundOverwrite: (background) =>
    set({ backgroundOverwrite: background }),
}));

export default useScenarioStore;
