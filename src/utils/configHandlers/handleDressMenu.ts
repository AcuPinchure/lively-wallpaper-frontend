import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import { SPRITE_DRESS_MAP, SPRITE_DRESS_NAMES } from "../constants";
import { ChatOption } from "@/store/types";

const { setCurrMessage, setExpression, setOptions, setExpressionOverwrite } =
  useChatStore.getState();

const { setDressOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

export default function handleDressMenu() {
  setConfigMode("dress");
  setOptions([
    {
      type: "option",
      text: "變更表情",
      onClick: handleExpressionMenu,
    },
    {
      type: "option",
      text: "自動",
      activeSubscriber: {
        stateName: "dressOverwrite",
        value: null,
      },
      onClick: () => {
        setDressOverwrite(null);
        setExpression("default");
        setCurrMessage("讓我自己換衣服吧~");
      },
    },
    {
      type: "option",
      text: "制服",
      onClick: () => {
        setCurrMessage("上課囉~");
        setExpression("default");
        handleUniform();
      },
    },
    {
      type: "option",
      text: "社團",
      onClick: () => {
        setCurrMessage("好想趕快見到同好會的大家~");
        setExpression("glad");
        handleClub();
      },
    },
    {
      type: "option",
      text: "休閒",
      onClick: () => {
        setCurrMessage("衣服選擇障礙中...");
        setExpression("sad");
        handleCasual();
      },
    },
    {
      type: "option",
      text: "居家",
      onClick: () => {
        setCurrMessage("我洗好澡了~");
        setExpression("default");
        handleHome();
      },
    },
    {
      type: "option",
      text: "玩樂",
      onClick: () => {
        setCurrMessage("今天要去哪裡玩呢~");
        setExpression("glad");
        handlePlay();
      },
    },
    {
      type: "back",
      onClick: handleCloseDressMenu,
    },
  ]);
}

function handleCloseDressMenu() {
  setConfigMode(null);
  setOptions([]);
  setCurrMessage("");
  setExpression("default");
}

function handleExpressionMenu() {
  setCurrMessage("今天心情如何？");
  setExpression("default");
  setOptions([
    {
      type: "option",
      text: "自動",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: null,
      },
      onClick: () => {
        setExpressionOverwrite(null);
        setCurrMessage("嘻嘻~");
      },
    },
    {
      type: "option",
      text: "開心",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: "glad",
      },
      onClick: () => {
        setExpressionOverwrite("glad");
        setCurrMessage("哇啊~");
      },
    },
    {
      type: "option",
      text: "難過",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: "sad",
      },
      onClick: () => {
        setExpressionOverwrite("sad");
        setCurrMessage("嗚嗚...");
      },
    },
    {
      type: "option",
      text: "生氣",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: "angry",
      },
      onClick: () => {
        setExpressionOverwrite("angry");
        setCurrMessage("喂！！");
      },
    },
    {
      type: "option",
      text: "驚訝",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: "shock",
      },
      onClick: () => {
        setExpressionOverwrite("shock");
        setCurrMessage("嗚誒！？");
      },
    },
    {
      type: "option",
      text: "預設",
      activeSubscriber: {
        stateName: "expressionOverwrite",
        value: "default",
      },
      onClick: () => {
        setExpressionOverwrite("default");
        setCurrMessage("嗨~");
      },
    },
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleUniform() {
  const uniforms = [
    ...SPRITE_DRESS_MAP.school.summer,
    ...SPRITE_DRESS_MAP.school.winter,
    ...SPRITE_DRESS_MAP.school.winter_snow,
  ];
  setOptions([
    ...uniforms.map((uniform) => {
      const fileNameWithoutExt = uniform.split(".")[0];
      const dressName =
        SPRITE_DRESS_NAMES[
          fileNameWithoutExt as keyof typeof SPRITE_DRESS_NAMES
        ];
      return {
        type: "option",
        text: dressName,
        activeSubscriber: {
          stateName: "dressOverwrite",
          value: uniform,
        },
        onClick: () => {
          setDressOverwrite(uniform);
          setExpression("glad");
          setCurrMessage("今天穿這件嗎？好開心~");
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleClub() {
  const clubs = Array.from(
    new Set([
      ...SPRITE_DRESS_MAP.club.hot,
      ...SPRITE_DRESS_MAP.club.warm,
      ...SPRITE_DRESS_MAP.club.cool,
      ...SPRITE_DRESS_MAP.club.cold,
    ])
  );
  setOptions([
    ...clubs.map((club) => {
      const fileNameWithoutExt = club.split(".")[0];
      const dressName =
        SPRITE_DRESS_NAMES[
          fileNameWithoutExt as keyof typeof SPRITE_DRESS_NAMES
        ];
      return {
        type: "option",
        text: dressName,
        activeSubscriber: {
          stateName: "dressOverwrite",
          value: club,
        },
        onClick: () => {
          setDressOverwrite(club);
          setExpression("glad");
          setCurrMessage("今天穿這件嗎？好開心~");
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleHome() {
  const homes = Array.from(
    new Set([
      ...SPRITE_DRESS_MAP.home.hot,
      ...SPRITE_DRESS_MAP.home.warm,
      ...SPRITE_DRESS_MAP.home.cool,
      ...SPRITE_DRESS_MAP.home.cold,
    ])
  );
  setOptions([
    ...homes.map((home) => {
      const fileNameWithoutExt = home.split(".")[0];
      const dressName =
        SPRITE_DRESS_NAMES[
          fileNameWithoutExt as keyof typeof SPRITE_DRESS_NAMES
        ];
      return {
        type: "option",
        text: dressName,
        activeSubscriber: {
          stateName: "dressOverwrite",
          value: home,
        },
        onClick: () => {
          setDressOverwrite(home);
          setExpression("glad");
          setCurrMessage("今天穿這件嗎？好開心~");
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleCasual() {
  setOptions([
    {
      type: "option",
      text: "熱爆...",
      onClick: () => {
        loadCasualTemperature("hot");
      },
    },
    {
      type: "option",
      text: "挺溫暖",
      onClick: () => {
        loadCasualTemperature("warm");
      },
    },
    {
      type: "option",
      text: "真涼爽",
      onClick: () => {
        loadCasualTemperature("cool");
      },
    },
    {
      type: "option",
      text: "冷爆...",
      onClick: () => {
        loadCasualTemperature("cold");
      },
    },
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function loadCasualTemperature(temperature: "hot" | "warm" | "cool" | "cold") {
  setOptions([
    ...SPRITE_DRESS_MAP.casual[temperature].map((casual) => {
      const fileNameWithoutExt = casual.split(".")[0];
      const dressName =
        SPRITE_DRESS_NAMES[
          fileNameWithoutExt as keyof typeof SPRITE_DRESS_NAMES
        ];
      return {
        type: "option",
        text: dressName,
        activeSubscriber: {
          stateName: "dressOverwrite",
          value: casual,
        },
        onClick: () => {
          setDressOverwrite(casual);
          setExpression("glad");
          setCurrMessage("今天穿這件嗎？好開心~");
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleCasual,
    },
  ]);
}

function handlePlay() {
  setOptions([
    {
      type: "option",
      text: "熱爆...",
      onClick: () => {
        loadPlayTemperature("hot");
      },
    },
    {
      type: "option",
      text: "挺溫暖",
      onClick: () => {
        loadPlayTemperature("warm");
      },
    },
    {
      type: "option",
      text: "真涼爽",
      onClick: () => {
        loadPlayTemperature("cool");
      },
    },
    {
      type: "option",
      text: "冷爆...",
      onClick: () => {
        loadPlayTemperature("cold");
      },
    },
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function loadPlayTemperature(temperature: "hot" | "warm" | "cool" | "cold") {
  setOptions([
    ...SPRITE_DRESS_MAP.play[temperature].map((play) => {
      const fileNameWithoutExt = play.split(".")[0];
      const dressName =
        SPRITE_DRESS_NAMES[
          fileNameWithoutExt as keyof typeof SPRITE_DRESS_NAMES
        ];
      return {
        type: "option",
        text: dressName,
        activeSubscriber: {
          stateName: "dressOverwrite",
          value: play,
        },
        onClick: () => {
          setDressOverwrite(play);
          setExpression("glad");
          setCurrMessage("今天穿這件嗎？好開心~");
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handlePlay,
    },
  ]);
}
