import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useScenarioStore from "@/store/useScenarioStore";

const { setCurrMessage, setExpression, setOptions } = useChatStore.getState();

const { setBackgroundOverwrite } = useScenarioStore.getState();

const { setConfigMode } = useLayoutStore.getState();

export default function handleBackgroundMenu() {
  setConfigMode("background");
  setCurrMessage("前輩要帶我去哪裡~");
  setExpression("default");
  setOptions([
    {
      type: "option",
      text: "自動",
      activeSubscriber: {
        stateName: "backgroundOverwrite",
        value: null,
      },
      onClick: () => {
        setBackgroundOverwrite(null);
        setCurrMessage("今天換你跟我走！");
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
