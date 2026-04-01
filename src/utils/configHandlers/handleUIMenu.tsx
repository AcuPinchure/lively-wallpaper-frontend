import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";

const { setCurrMessage, setExpression, setOptions } = useChatStore.getState();

const { setConfigMode, setShowDebug } = useLayoutStore.getState();

export default function handleUIMenu() {
  const showDebug = useLayoutStore.getState().showDebug;

  setConfigMode("UI");
  setCurrMessage("你想調整什麼呢？");
  setExpression("default");
  setOptions([
    {
      key: "status-bar",
      type: "option",
      text: "狀態欄高度",
      active: false,
      onClick: () => {
        setConfigMode("statusBar");
      },
    },
    {
      key: "action-bar",
      type: "option",
      text: "桌面高度",
      active: false,
      onClick: () => {
        setConfigMode("actionHeight");
      },
    },
    {
      key: "margin-x",
      type: "option",
      text: "兩側邊界寬度",
      active: false,
      onClick: () => {
        setConfigMode("marginX");
      },
    },
    {
      key: "debug",
      type: "option",
      text: "顯示Debug資訊",
      active: showDebug,
      onClick: () => {
        setShowDebug(!showDebug);
        handleUIMenu();
      },
    },
    {
      key: "reload",
      type: "option",
      text: "強制重新載入",
      active: false,
      onClick: () => {
        window.location.reload();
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
