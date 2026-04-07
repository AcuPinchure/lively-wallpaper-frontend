import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import useMapStore from "@/store/useMapStore";
import useScenarioStore from "@/store/useScenarioStore";
import { Box } from "@mui/material";

const DebugInfo: React.FC = () => {
  const layoutStore = useLayoutStore();
  const chatStore = useChatStore();
  const mapStore = useMapStore();
  const scenarioStore = useScenarioStore();

  return (
    layoutStore.showDebug && (
      <Box
        position={"fixed"}
        top={0}
        left={0}
        padding={1}
        fontSize={"10px"}
        width={"100vw"}
        height={"100vh"}
        bgcolor={"rgba(0, 0, 0, 0.3)"}
        color={"white"}
        sx={{
          lineBreak: "anywhere",
          whiteSpace: "pre-wrap",
          pointerEvents: "none",
        }}
        zIndex={10000}
      >
        <p>
          layoutStore:{" "}
          {JSON.stringify({
            loading: layoutStore.loading,
            doNotDisturb: layoutStore.doNotDisturb,
            configMode: layoutStore.configMode,
            statusBarHeight: layoutStore.statusBarHeight,
            marginX: layoutStore.marginX,
            actionHeight: layoutStore.actionHeight,
            parallax: layoutStore.parallax,
          })}
        </p>
        <p>
          chatStore:{" "}
          {JSON.stringify({
            loading: chatStore.loading,
            online: chatStore.online,
            expand: chatStore.expand,
            currMessage: chatStore.currMessage,
            prevMessages: chatStore.prevMessages,
            expression: chatStore.expression,
            expressionOverwrite: chatStore.expressionOverwrite,
            options: chatStore.options.map((option) => `${option.type}`),
          })}
        </p>
        <p>
          mapStore:{" "}
          {JSON.stringify({
            loading: mapStore.loading,
            viewBounds: mapStore.viewBounds,
            markers: mapStore.markers,
          })}
        </p>
        <p>
          scenarioStore:{" "}
          {JSON.stringify({
            schedule: scenarioStore.schedule,
            currMonth: scenarioStore.currMonth,
            temperature: scenarioStore.temperature,
            updateTime: scenarioStore.updateTime,
            currDress: scenarioStore.currDress,
            dressOverwrite: scenarioStore.dressOverwrite,
            currBackground: scenarioStore.currBackground,
            backgroundOverwrite: scenarioStore.backgroundOverwrite,
          })}
        </p>
        <p>
          client:{" "}
          {JSON.stringify({
            width: window.innerWidth,
            height: window.innerHeight,
            fontSize: window.getComputedStyle(document.body).fontSize,
          })}
        </p>
      </Box>
    )
  );
};

export default DebugInfo;
