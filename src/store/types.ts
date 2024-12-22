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
      type: "option";
      text: string;
      activeSubscriber?: {
        stateName:
          | "expressionOverwrite"
          | "dressOverwrite"
          | "backgroundOverwrite";
        value: string | null;
      };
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
  schedule: "jog" | "school" | "club" | "casual" | "home" | "play" | null;
  season: "summer" | "winter" | null;
  temperature: "hot" | "warm" | "cool" | "cold" | null;
  updateTime: number;
  currDress: string | null;
  dressOverwrite: string | null;
  currBackground: string | null;
  backgroundOverwrite: string | null;
  updateScenario: () => void;
  setCurrentDress: (dress: string) => void;
  setCurrentBackground: (background: string) => void;
  setDressOverwrite: (dress: string | null) => void;
  setBackgroundOverwrite: (background: string | null) => void;
}

interface MarkerData {
  name: string;
  isHere: boolean;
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
