export const SPRITE_DRESS_URL =
  "https://file.acupinchure.com/LivelyAssets/sprite/dress";
export const SPRITE_FACE_URL =
  "https://file.acupinchure.com/LivelyAssets/sprite/face";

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

export const BACKGROUND_URL =
  "https://file.acupinchure.com/LivelyAssets/background";

// export const BACKGROUND_URL = "/background";

export const FALLBACK_BACKGROUND = "/fallback/background.jpg";

export const DATA_URL = "/data";

export const SCENARIO_MAP = {
  schedule: {
    workDay: {},
  },
};

export {
  SPRITE_DATA,
  SPRITE_SCHEDULE_MAP,
  SPRITE_TEMPERATURE_MAP,
} from "./spriteData";

export const CUSTOM_EASE = "cubic-bezier(.47,0,.08,.99)";

export { BACKGROUND_DATA, LOCATION_DATA } from "./backgroundData";
