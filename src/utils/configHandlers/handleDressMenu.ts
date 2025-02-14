import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";
import {
  SPRITE_DATA,
  SPRITE_SCHEDULE_MAP,
  SPRITE_TEMPERATURE_MAP,
} from "../constants";
import { ChatOption } from "@/store/types";

const { setCurrMessage, setExpression, setOptions, setExpressionOverwrite } =
  useChatStore.getState();

const { setDressOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

function listSchedule(sprite_data: typeof SPRITE_DATA) {
  const schedules = new Set<string>();
  Object.values(sprite_data).forEach((data) => {
    data.schedule.forEach((schedule) => schedules.add(schedule));
  });
  return Array.from(schedules);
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
    ...listSchedule(SPRITE_DATA).map((schedule) => {
      return {
        key: schedule,
        type: "option",
        text: SPRITE_SCHEDULE_MAP[schedule as keyof typeof SPRITE_SCHEDULE_MAP],
        active:
          SPRITE_DATA[currDressOverwrite || ""]?.schedule.includes(schedule) ||
          false,
        onClick: () => handleSelectSchedule(schedule),
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}

function handleSelectSchedule(schedule: string) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  // count all dress with the selected schedule
  const dressOfSchedule = Object.values(SPRITE_DATA).filter((data) =>
    data.schedule.includes(schedule)
  );

  // if dress count <= 7, show all dress
  if (dressOfSchedule.length <= 7) {
    setOptions([
      ...dressOfSchedule.map((data) => {
        return {
          key: data.file_name,
          type: "option",
          text: data.name,
          active: currDressOverwrite === data.file_name,
          onClick: () => {
            handleSelectDress(data.file_name);
            handleSelectSchedule(schedule);
          },
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  } else {
    // if dress count > 7, show temperature options
    const temperatures = new Set<string>();
    dressOfSchedule.forEach((data) => {
      data.temperature.forEach((temperature) => temperatures.add(temperature));
    });
    setOptions([
      ...Array.from(temperatures).map((temperature) => {
        return {
          key: `${schedule}-${temperature}`,
          type: "option",
          text: SPRITE_TEMPERATURE_MAP[
            temperature as keyof typeof SPRITE_TEMPERATURE_MAP
          ],
          active:
            SPRITE_DATA[currDressOverwrite || ""]?.temperature.includes(
              temperature
            ),
          onClick: () => handleSelectTemperature(schedule, temperature),
        } as ChatOption;
      }),
      {
        type: "back",
        onClick: handleScheduleMenu,
      },
    ]);
  }
}

function handleSelectTemperature(schedule: string, temperature: string) {
  const currDressOverwrite = useScenarioStore.getState().dressOverwrite;

  const dressOfTemperature = Object.values(SPRITE_DATA).filter(
    (data) =>
      data.schedule.includes(schedule) && data.temperature.includes(temperature)
  );

  setOptions([
    ...dressOfTemperature.map((data) => {
      return {
        key: data.file_name,
        type: "option",
        text: data.name,
        active: currDressOverwrite === data.file_name,
        onClick: () => {
          handleSelectDress(data.file_name);
          handleSelectTemperature(schedule, temperature);
        },
      } as ChatOption;
    }),
    {
      type: "back",
      onClick: () => handleSelectSchedule(schedule),
    },
  ]);
}

function handleSelectDress(dress: string) {
  setDressOverwrite(dress);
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
