import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";

const { setCurrMessage, setExpression, setOptions } = useChatStore.getState();

const { setConfigMode } = useLayoutStore.getState();

export default function handleUIMenu() {
  setConfigMode("UI");
  setCurrMessage("你想調整什麼呢？");
  setExpression("default");
  setOptions([
    {
      type: "option",
      text: "狀態欄高度",
      onClick: () => {
        setConfigMode("statusBar");
      },
    },
    {
      type: "option",
      text: "桌面高度",
      onClick: () => {
        setConfigMode("actionHeight");
      },
    },
    {
      type: "option",
      text: "兩側邊界寬度",
      onClick: () => {
        setConfigMode("marginX");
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
