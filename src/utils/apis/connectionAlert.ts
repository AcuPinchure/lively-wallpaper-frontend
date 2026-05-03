import useChatStore from "@/store/useChatStore";

const RESET_DELAY_MS = 3000;

const resetAfterDelay = (): void => {
  setTimeout(() => {
    const { setExpression, setCurrMessage } = useChatStore.getState();
    setExpression("default");
    setCurrMessage("");
  }, RESET_DELAY_MS);
};

export const alertOffline = (): void => {
  const { setOnline, setExpression, setCurrMessage } = useChatStore.getState();
  setOnline(false);
  setExpression("sad");
  setCurrMessage("網路似乎斷線了...");
  resetAfterDelay();
};

export const alertOnline = (): void => {
  const { setOnline, setExpression, setCurrMessage } = useChatStore.getState();
  setOnline(true);
  setExpression("glad");
  setCurrMessage("網路連線恢復了！");
  resetAfterDelay();
};
