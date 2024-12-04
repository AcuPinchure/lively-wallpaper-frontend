import { create } from "zustand";

interface LayoutState {
  layout: "mobile" | "desktop";
  statusBarHeight: number;
  marginX: number;
  actionHeight: number;
  parallax: {
    startX: number;
    startY: number;
    x: number;
    y: number;
  };
  switchLayout: () => void;
  setStatusBarHeight: (height: number) => void;
  setMarginX: (marginX: number) => void;
  setActionHeight: (height: number) => void;
  setParallaxStart: (start: { x: number; y: number }) => void;
  setParallaxOffset: (offset: { x: number; y: number }) => void;
  resetParallax: () => void;
}

const useLayoutStore = create<LayoutState>((set) => ({
  layout: "desktop",
  statusBarHeight: 30,
  marginX: 10,
  actionHeight: 350,
  parallax: {
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
  },
  switchLayout: () =>
    set((state) => ({
      layout: state.layout === "desktop" ? "mobile" : "desktop",
    })),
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
}));

export default useLayoutStore;
