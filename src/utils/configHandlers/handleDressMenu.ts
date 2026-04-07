import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import { SPRITE_DATA } from "@/utils/constants";
import { ChatOption } from "@/store/types";
import {
  getSpriteById,
  getSpritesByScheduleTag,
  getSpritesByScheduleAndTemp,
  getScheduleTagName,
  getTemperatureName,
} from "@/utils/dataHelpers";

const { setCurrMessage, setExpression, setOptions, setExpressionOverwrite } =
  useChatStore.getState();

const { setDressOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

function listScheduleTagIds(): number[] {
  const tagIds = new Set<number>();
  Object.values(SPRITE_DATA).forEach((sprite) => {
    sprite.schedule.forEach((id) => tagIds.add(id));
  });
  return Array.from(tagIds);
}

export default function handleDressMenu() {
  setConfigMode("dress");
  setOptions([
    {
      key: "face",
      type: "option",
      text: "變更表情",
      active: false,
      onClick: handleExpressionMenu,
    },
    {
      key: "dress",
      type: "option",
      text: "變更服裝",
      active: false,
      onClick: () => {
        setCurrMessage("咦？前輩幫我挑衣服嗎？");
        setExpression("shock");
        handleScheduleMenu();
      },
    },
    {
      type: "back",
      onClick: handleCloseDressMenu,
    },
  ]);
}

function handleScheduleMenu() {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;
  const currSprite = currDressOverwrite !== null
    ? getSpriteById(currDressOverwrite)
    : null;

  setOptions([
    {
      key: "auto-dress",
      type: "option",
      text: "自動",
      active: currDressOverwrite === null,
      onClick: () => {
        setDressOverwrite(null);
        setExpression("default");
        setCurrMessage("讓我自己換衣服吧~");
        handleScheduleMenu();
      },
    },
    ...listScheduleTagIds().map((scheduleId) => {
      return {
        key: `schedule-${scheduleId}`,
        type: "option",
        text: getScheduleTagName(scheduleId),
        active: currSprite?.schedule.includes(scheduleId) || false,
        onClick: () => handleSelectSchedule(scheduleId),
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleSelectSchedule(scheduleId: number) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  const dressOfSchedule = getSpritesByScheduleTag(scheduleId);

  if (dressOfSchedule.length <= 7) {
    setOptions([
      ...dressOfSchedule.map((sprite) => {
        return {
          key: `sprite-${sprite.id}`,
          type: "option",
          text: sprite.name,
          active: currDressOverwrite === sprite.id,
          onClick: () => {
            handleSelectDress(sprite.id);
            handleSelectSchedule(scheduleId);
          },
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  } else {
    const tempIds = new Set<number>();
    dressOfSchedule.forEach((sprite) => {
      sprite.temperature.forEach((id) => tempIds.add(id));
    });
    setOptions([
      ...Array.from(tempIds).map((tempId) => {
        const currSprite = currDressOverwrite !== null
          ? getSpriteById(currDressOverwrite)
          : null;
        return {
          key: `temp-${scheduleId}-${tempId}`,
          type: "option",
          text: getTemperatureName(tempId),
          active: currSprite?.temperature.includes(tempId) || false,
          onClick: () => handleSelectTemperature(scheduleId, tempId),
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  }
}

function handleSelectTemperature(scheduleId: number, tempId: number) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  const dressOfTemperature = getSpritesByScheduleAndTemp(scheduleId, tempId);

  setOptions([
    ...dressOfTemperature.map((sprite) => {
      return {
        key: `sprite-${sprite.id}`,
        type: "option",
        text: sprite.name,
        active: currDressOverwrite === sprite.id,
        onClick: () => {
          handleSelectDress(sprite.id);
          handleSelectTemperature(scheduleId, tempId);
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: () => handleSelectSchedule(scheduleId),
    },
  ]);
}

function handleSelectDress(id: number) {
  setDressOverwrite(id);
  setExpression("glad");
  setCurrMessage("今天穿這件嗎？好開心~");
}

function handleCloseDressMenu() {
  setConfigMode(null);
  setOptions([]);
  setCurrMessage("");
  setExpression("default");
}

function handleExpressionMenu() {
  const currExpressionOverwrite = useChatStore.getState().expressionOverwrite;

  setCurrMessage("今天心情如何？");
  setExpression("default");
  setOptions([
    {
      key: "auto-expression",
      type: "option",
      text: "自動",
      active: currExpressionOverwrite === null,
      onClick: () => {
        setExpressionOverwrite(null);
        setCurrMessage("嘻嘻~");
      },
    },
    {
      key: "glad",
      type: "option",
      text: "開心",
      active: currExpressionOverwrite === "glad",
      onClick: () => {
        setExpressionOverwrite("glad");
        setCurrMessage("哇啊~");
      },
    },
    {
      key: "sad",
      type: "option",
      text: "難過",
      active: currExpressionOverwrite === "sad",
      onClick: () => {
        setExpressionOverwrite("sad");
        setCurrMessage("嗚嗚...");
      },
    },
    {
      key: "angry",
      type: "option",
      text: "生氣",
      active: currExpressionOverwrite === "angry",
      onClick: () => {
        setExpressionOverwrite("angry");
        setCurrMessage("喂！！");
      },
    },
    {
      key: "shock",
      type: "option",
      text: "驚訝",
      active: currExpressionOverwrite === "shock",
      onClick: () => {
        setExpressionOverwrite("shock");
        setCurrMessage("嗚誒！？");
      },
    },
    {
      key: "default",
      type: "option",
      text: "預設",
      active: currExpressionOverwrite === "default",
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
