import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";

const { setCurrMessage, setExpression, setOptions, setExpressionOverwrite } =
  useChatStore.getState();

const { setDressOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

export default function handleDressMenu() {
  setConfigMode("dress");
  setCurrMessage("今天要換什麼衣服呢?");
  setExpression("default");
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
        setCurrMessage("讓我自己換衣服吧~");
      },
    },
    {
      type: "option",
      text: "制服",
      onClick: () => console.log("制服"),
    },
    {
      type: "option",
      text: "社團",
      onClick: () => console.log("休閒"),
    },
    {
      type: "option",
      text: "休閒",
      onClick: () => console.log("正式"),
    },
    {
      type: "option",
      text: "居家",
      onClick: () => console.log("休閒"),
    },
    {
      type: "option",
      text: "玩樂",
      onClick: () => console.log("休閒"),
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
  setCurrMessage("今天心情如何?");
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
        setCurrMessage("我回到自動表情了~");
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
        setCurrMessage("我很開心呢~");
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
        setCurrMessage("我很難過呢~");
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
        setCurrMessage("我很生氣呢~");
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
        setCurrMessage("我很驚訝呢~");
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
        setCurrMessage("我回到預設表情了~");
      },
    },
    {
      type: "back",
      onClick: handleDressMenu,
    },
  ]);
}
