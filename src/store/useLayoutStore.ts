import { create } from "zustand";
import { LayoutStore } from "./types";

const initData = JSON.parse(localStorage.getItem("initStore")!).layout as Omit<
  LayoutStore,
  | "setLoading"
  | "setDoNotDisturb"
  | "setConfigMode"
  | "setStatusBarHeight"
  | "setMarginX"
  | "setActionHeight"
  | "setParallaxStart"
  | "setParallaxOffset"
  | "resetParallax"
  | "setShowDebug"
>;

const useLayoutStore = create<LayoutStore>((set) => ({
  loading: {
    sprite: initData.loading.sprite,
    background: initData.loading.background,
  },
  doNotDisturb: initData.doNotDisturb,
  configMode: initData.configMode,
  statusBarHeight: initData.statusBarHeight,
  marginX: initData.marginX,
  actionHeight: initData.actionHeight,
  parallax: {
    startX: initData.parallax.startX,
    startY: initData.parallax.startY,
    x: initData.parallax.x,
    y: initData.parallax.y,
  },
  showDebug: initData.showDebug,
  setLoading: (loading) =>
    set((state) => ({ loading: { ...state.loading, ...loading } })),
  setDoNotDisturb: (value) => set({ doNotDisturb: value }),
  setConfigMode: (mode) => set({ configMode: mode }),
  setStatusBarHeight: (height) => set({ statusBarHeight: height }),
  setMarginX: (marginX) => set({ marginX }),
  setActionHeight: (height) => set({ actionHeight: height }),
  setParallaxStart: (start) =>
    set((state) => ({
      parallax: {
        ...state.parallax,
        startX: start.x,
        startY: start.y,
      },
    })),
  setParallaxOffset: (offset) =>
    set((state) => ({
      parallax: {
        ...state.parallax,
        x: offset.x - state.parallax.startX,
        y: offset.y - state.parallax.startY,
      },
    })),
  resetParallax: () =>
    set({
      parallax: {
        startX: 0,
        startY: 0,
        x: 0,
        y: 0,
      },
    }),
  setShowDebug: (showDebug) => set({ showDebug }),
}));

export default useLayoutStore;
