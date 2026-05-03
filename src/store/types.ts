export interface LayoutStore {
  loading: {
    sprite: boolean;
    background: boolean;
  };
  doNotDisturb: boolean;
  configMode:
    | null
    | "UI"
    | "statusBar"
    | "marginX"
    | "actionHeight"
    | "dress"
    | "background";
  statusBarHeight: number;
  marginX: number;
  actionHeight: number;
  parallax: {
    startX: number;
    startY: number;
    x: number;
    y: number;
  };
  showDebug: boolean;
  setLoading: (
    loading: Partial<{ sprite: boolean; background: boolean }>
  ) => void;
  setDoNotDisturb: (value: boolean) => void;
  setConfigMode: (
    mode:
      | null
      | "UI"
      | "statusBar"
      | "marginX"
      | "actionHeight"
      | "dress"
      | "background"
  ) => void;
  setStatusBarHeight: (height: number) => void;
  setMarginX: (marginX: number) => void;
  setActionHeight: (height: number) => void;
  setParallaxStart: (start: { x: number; y: number }) => void;
  setParallaxOffset: (offset: { x: number; y: number }) => void;
  resetParallax: () => void;
  setShowDebug: (showDebug: boolean) => void;
}

export type ChatOption =
  | {
      key: string;
      type: "option";
      text: string;
      active: boolean;
      endIcon?: React.ReactNode;
      onClick: () => void;
    }
  | {
      type: "back";
      onClick: () => void;
    };

export interface ChatStore {
  loading: boolean;
  online: boolean;
  expand: boolean;
  currMessage: string;
  prevMessages: string[];
  expression: "default" | "glad" | "sad" | "angry" | "shock";
  expressionOverwrite: "default" | "glad" | "sad" | "angry" | "shock" | null;
  options: ChatOption[];
  setLoading: (loading: boolean) => void;
  setOnline: (online: boolean) => void;
  setExpand: (expand: boolean) => void;
  setCurrMessage: (currMessage: string) => void;
  setPrevMessages: (prevMessages: string[]) => void;
  setOptions: (options: ChatOption[]) => void;
  setExpression: (
    expression: "default" | "glad" | "sad" | "angry" | "shock"
  ) => void;
  setExpressionOverwrite: (
    expression: "default" | "glad" | "sad" | "angry" | "shock" | null
  ) => void;
}

export interface ScenarioStore {
  schedule: number | null;
  currMonth: number | null;
  temperature: number | null;
  weather: number | null;
  sun: number | null;
  updateTime: number;
  currDress: number | null;
  dressOverwrite: number | null;
  currBackground: number | null;
  backgroundOverwrite: number | null;
  updateScenario: () => Promise<"ok" | "skipped" | "failed">;
  setCurrentDress: (dress: number) => void;
  setCurrentBackground: (background: number) => void;
  setDressOverwrite: (dress: number | null) => void;
  setBackgroundOverwrite: (background: number | null) => void;
}

interface MarkerData {
  name: string;
  isHere: boolean;
  isInit: boolean;
  lat: number;
  lng: number;
}

export interface MapStore {
  loading: boolean;
  viewBounds: [[number, number], [number, number]];
  markers: MarkerData[];
  setMarkers: (markers: MarkerData[]) => void;
  fitBounds: () => void;
  setLoading: (loading: boolean) => void;
}
