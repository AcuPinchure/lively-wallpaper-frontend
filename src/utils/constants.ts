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

export const RNG_PER_DAY = [
  0.056, 0.623, 0.633, 0.122, 0.146, 0.443, 0.605, 0.374, 0.464, 0.173, 0.645,
  0.903, 0.882, 0.156, 0.649, 0.398, 0.569, 0.097, 0.625, 0.756, 0.884, 0.828,
  0.537, 0.725, 0.081, 0.051, 0.424, 0.107, 0.34, 0.311, 0.106, 0.091, 0.0,
  0.374, 0.406, 0.121, 0.561, 0.8, 0.633, 0.256, 0.226, 0.084, 0.516, 0.766,
  0.323, 0.65, 0.511, 0.63, 0.619, 0.957, 0.025, 0.751, 0.067, 0.781, 0.478,
  0.327, 0.353, 0.877, 0.005, 0.718, 0.558, 0.383, 0.044, 0.35, 0.835, 0.814,
  0.099, 0.688, 0.367, 0.087, 0.573, 0.1, 0.475, 0.505, 0.572, 0.434, 0.321,
  0.374, 0.439, 0.828, 0.167, 0.477, 0.9, 0.434, 0.425, 0.588, 0.226, 0.268,
  0.994, 0.005, 0.547, 0.759, 0.05, 0.376, 0.801, 0.605, 0.386, 0.994, 0.558,
  0.538, 0.18, 0.967, 0.24, 0.449, 0.664, 0.431, 0.564, 0.056, 0.68, 0.308,
  0.214, 0.001, 0.682, 0.225, 0.349, 0.798, 0.612, 0.419, 0.69, 0.55, 0.855,
  0.512, 0.896, 0.482, 0.297, 0.103, 0.594, 0.505, 0.633, 0.267, 0.675, 0.661,
  0.828, 0.129, 0.089, 0.134, 0.135, 0.432, 0.832, 0.438, 0.521, 0.649, 0.655,
  0.306, 0.978, 0.078, 0.725, 0.776, 0.111, 0.809, 0.767, 0.023, 0.516, 0.406,
  0.508, 0.064, 0.109, 0.917, 0.774, 0.762, 0.904, 0.7, 0.746, 0.411, 0.813,
  0.051, 0.357, 0.214, 0.335, 0.184, 0.907, 0.635, 0.013, 0.44, 0.544, 0.445,
  0.942, 0.464, 0.811, 0.461, 0.558, 0.046, 0.056, 0.981, 0.436, 0.086, 0.95,
  0.565, 0.457, 0.604, 0.457, 0.288, 0.751, 0.032, 0.279, 0.607, 0.536, 0.018,
  0.17, 0.817, 0.816, 0.133, 0.283, 0.985, 0.23, 0.043, 0.572, 0.275, 0.895,
  0.181, 0.958, 0.816, 0.666, 0.851, 0.703, 0.455, 0.294, 0.571, 0.475, 0.395,
  0.411, 0.514, 0.051, 0.396, 0.576, 0.113, 0.355, 0.077, 0.879, 0.384, 0.454,
  0.95, 0.218, 0.278, 0.392, 0.466, 0.633, 0.468, 0.482, 0.27, 0.228, 0.674,
  0.096, 0.859, 0.39, 0.278, 0.923, 0.714, 0.502, 0.199, 0.924, 0.687, 0.596,
  0.827, 0.854, 0.587, 0.922, 0.325, 0.264, 0.861, 0.042, 0.575, 0.699, 0.513,
  0.639, 0.679, 0.422, 0.55, 0.825, 0.802, 0.922, 0.474, 0.627, 0.905, 0.657,
  0.284, 0.803, 0.837, 0.266, 0.243, 0.61, 0.363, 0.074, 0.214, 0.915, 0.27,
  0.261, 0.697, 0.326, 0.121, 0.826, 0.656, 0.359, 0.317, 0.574, 0.802, 0.032,
  0.008, 0.646, 0.131, 0.97, 0.122, 0.293, 0.127, 0.986, 0.718, 0.017, 0.885,
  0.078, 0.762, 0.656, 0.074, 0.306, 0.935, 0.209, 0.493, 0.947, 0.713, 0.857,
  0.617, 0.584, 0.501, 0.025, 0.098, 0.548, 0.216, 0.947, 0.166, 0.972, 0.542,
  0.175, 0.168, 0.045, 0.987, 0.366, 0.418, 0.206, 0.435, 0.544, 0.697, 0.123,
  0.964, 0.654, 0.155, 0.183, 0.951, 0.627, 0.976, 0.713, 0.811, 0.603, 0.448,
  0.792, 0.158, 0.623, 0.068, 0.161, 0.036, 0.784, 0.627, 0.446, 0.854, 0.259,
  0.478, 0.168, 0.948,
];

export const SPRITE_DRESS_MAP = {
  jog: {
    hot: ["summer_practice_style.png"],
    warm: ["summer_practice_style.png"],
    cool: ["winter_practice_style.png"],
    cold: ["winter_practice_style.png"],
  },
  school: {
    summer: ["summer_uniform.png"],
    winter: ["winter_uniform.png"],
    winter_snow: ["fes_sr_3.png"],
  },
  club: {
    hot: ["summer_practice_style.png", "stage_costume.png"],
    warm: ["summer_practice_style.png", "stage_costume.png"],
    cool: ["winter_practice_style.png", "stage_costume.png"],
    cold: ["winter_practice_style.png", "stage_costume.png"],
  },
  casual: {
    hot: ["summer_private.png", "gacha_sr_2.png", "fes_ur_1.png"],
    warm: [
      "event_sr_1.png",
      "event_sr_8.png",
      "event_ur_3.png",
      "event_ur_6.png",
      "gacha_ur_2.png",
    ],
    cool: [
      "winter_private.png",
      "event_sr_3.png",
      "event_ur_2_a.png",
      "fes_ur_3.png",
    ],
    cold: ["event_sr_6.png", "fes_sr_1.png", "gacha_ur_1.png"],
  },
  play: {
    hot: [
      "event_sr_4.png",
      "event_ur_1.png",
      "event_ur_7.png",
      "event_ur_8.png",
      "swimsuit.png",
    ],
    warm: [
      "event_sr_2.png",
      "event_sr_4.png",
      "event_sr_7.png",
      "event_ur_7.png",
    ],
    cool: [
      "event_sr_2.png",
      "event_sr_4.png",
      "event_sr_7.png",
      "event_ur_2.png",
    ],
    cold: [
      "event_sr_2.png",
      "event_sr_4.png",
      "event_sr_7.png",
      "event_ur_2.png",
    ],
  },
  home: {
    hot: ["fes_ur_2.png", "event_sr_9.png"],
    warm: ["fes_ur_2.png", "event_sr_9.png"],
    cool: ["pajama.png"],
    cold: ["pajama.png"],
  },
} as const;

export const SPRITE_DRESS_NAMES = {
  summer_uniform: "夏季制服",
  winter_uniform: "冬季制服",
  summer_private: "夏季私服",
  winter_private: "冬季私服",
  summer_practice_style: "夏季訓練服",
  winter_practice_style: "冬季訓練服",
  stage_costume: "理想的女主角",
  pajama: "睡衣放髮",
  fes_sr_1: "命運的邂逅",
  fes_sr_3: "冬季制服外套",
  fes_ur_1: "盛開的花園",
  fes_ur_2: "森林的香氣",
  fes_ur_3: "練習擺動作",
  gacha_sr_2: "很有上進心",
  gacha_ur_1: "奧菲莉亞",
  gacha_ur_2: "可愛的孩子",
  event_sr_1: "水之精靈",
  event_sr_2: "桌球之道",
  event_sr_3: "化成一陣風",
  event_sr_4: "役者之魂",
  event_sr_6: "意外的素顏",
  event_sr_7: "優雅的紅葉",
  event_sr_8: "同款的兔子",
  event_sr_9: "かなしず之夜",
  event_ur_1: "桜坂牌刨冰",
  event_ur_2: "月之世界",
  event_ur_2_a: "前輩是我的",
  event_ur_3: "真愛巧克力",
  event_ur_6: "庭園派對",
  event_ur_7: "夏日祭典",
  event_ur_8: "叢林探險隊",
  swimsuit: "海浪的聲音",
} as const;

export const CUSTOM_EASE = "cubic-bezier(.47,0,.08,.99)";

export { BACKGROUND_DATA, LOCATION_DATA } from "./backgroundData";
