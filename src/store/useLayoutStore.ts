import { create } from "zustand";
import { LayoutStore } from "./types";

// all size in pixel
// these settings are for S23 ultra
const useLayoutStore = create<LayoutStore>((set) => ({
  loading: {
    sprite: false,
    background: false,
  },
  doNotDisturb: false,
  configMode: null,
  statusBarHeight: 35,
  marginX: 10,
  actionHeight: 255,
  parallax: {
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
  },
  showDebug: false,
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
