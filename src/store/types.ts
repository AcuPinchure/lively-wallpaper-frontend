export interface LayoutStore {
  layout: "mobile" | "desktop";
  configMode: null | "statusBar" | "marginX" | "actionHeight";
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
  setConfigMode: (
    mode: null | "statusBar" | "marginX" | "actionHeight"
  ) => void;
  setStatusBarHeight: (height: number) => void;
  setMarginX: (marginX: number) => void;
  setActionHeight: (height: number) => void;
  setParallaxStart: (start: { x: number; y: number }) => void;
  setParallaxOffset: (offset: { x: number; y: number }) => void;
  resetParallax: () => void;
}
