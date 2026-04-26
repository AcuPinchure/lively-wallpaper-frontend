import {
  BackgroundData,
  LocationData,
  ScheduleData,
  ScheduleTagData,
} from "./types";
import { SpriteData, TemperatureData } from "./types";

export const SPRITE_DRESS_URL =
  "https://lively.acupinchure.com/sprite/shizuku/dress";
export const SPRITE_FACE_URL =
  "https://lively.acupinchure.com/sprite/shizuku/face";

// export const SPRITE_DRESS_URL = "/sprite/dress";
// export const SPRITE_FACE_URL = "/sprite/face";

export const SPRITE_FACE_MAP = {
  angry: ["0003_angry.png", "0002_angry2.png", "0001_angry3.png"],
  shock: ["0006_shock.png", "0005_shock2.png", "0004_shock3.png"],
  glad: ["0009_glad.png", "0008_glad2.png", "0007_glad3.png"],
  sad: ["0012_sad.png", "0011_sad2.png", "0010_sad3.png"],
  default: ["0015_default.png", "0014_default2.png", "0013_default3.png"],
} as const;

export const FALLBACK_SPRITE_DRESS = "/fallback/dress.png";

export const BACKGROUND_URL = "https://lively.acupinchure.com/background";

// export const BACKGROUND_URL = "/background";

export const FALLBACK_BACKGROUND = "/fallback/background.jpg";

export const DATA_URL = "/data";

export const SCENARIO_MAP = {
  schedule: {
    workDay: {},
  },
};

export const CUSTOM_EASE = "cubic-bezier(.47,0,.08,.99)";

// range: 0 ~ 1
export const BACKGROUND_SCHEDULE_LEAVE_FACTOR = {
  school_break: 0.6,
  club: 0.4,
  stay: 0.4,
  jog: 0.5,
  home: 0,
  school_gate: 0,
  class: 0,
  play: 0.6,
  play_session: 0.2,
  school_commute: 0.6,
  casual: 0.8,
  commute: 0.6,
};

export const BACKGROUND_DATA = JSON.parse(
  window.localStorage.getItem("backgroundData")!,
) as BackgroundData;

export const LOCATION_DATA = JSON.parse(
  window.localStorage.getItem("locationData")!,
) as LocationData;

export const SCHEDULE_DATA = JSON.parse(
  window.localStorage.getItem("scheduleData")!,
) as ScheduleData;

export const SCHEDULE_TAG_DATA = JSON.parse(
  window.localStorage.getItem("scheduleTags")!,
) as ScheduleTagData;

export const SPRITE_DATA = JSON.parse(
  window.localStorage.getItem("spriteData")!,
) as SpriteData;

export const TEMPERATURE_DATA = JSON.parse(
  window.localStorage.getItem("temperatureTags")!,
) as TemperatureData;
