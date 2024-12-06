import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";
import { useEffect } from "react";
import Sprite from "@/components/livelyContent/Sprite";
import ParallaxWrapper from "./ParallaxWrapper";
import Background from "@/components/livelyContent/Background";
import Chat from "@/components/livelyContent/Chat";
import DoNotDisturbScreen from "./DoNotDisturbScreen";
import Options from "../livelyContent/options/Options";

const SHOULD_SPRITE_BLUR: (string | null)[] = [
  "statusBar",
  "marginX",
  "actionHeight",
];
const SHOULD_BACKGROUND_BLUR: (string | null)[] = [
  "dress",
  "statusBar",
  "marginX",
  "actionHeight",
];

const ParallaxArea: React.FC = () => {
  const {
    setParallaxOffset,
    setParallaxStart,
    resetParallax,
    statusBarHeight,
    marginX,
    actionHeight,
    doNotDisturb,
    configMode,
  } = useLayoutStore();

  useEffect(() => {
    function handleDrag(event: TouchEvent) {
      setParallaxOffset({
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      });
    }

    function handleDown(event: TouchEvent) {
      setParallaxStart({
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      });
    }

    function handleUp() {
      resetParallax();
    }

    window.addEventListener("touchmove", handleDrag);
    window.addEventListener("touchstart", handleDown);
    window.addEventListener("touchend", handleUp);

    return () => {
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchstart", handleDown);
      window.removeEventListener("touchend", handleUp);
    };
  }, [setParallaxOffset, setParallaxStart, resetParallax]);

  return (
    <Box
      flex={1}
      position={"relative"}
      paddingTop={`${statusBarHeight}px`}
      paddingX={`${marginX}px`}
      overflow={"hidden"}
    >
      <DoNotDisturbScreen />
      <ParallaxWrapper
        boxProps={{
          bottom: "-20px",
          left:
            configMode === "dress"
              ? "150px"
              : `calc((100vh - ${actionHeight}px) / -40)`,
          zIndex: 1,
        }}
        offsetMultiplier={{
          x: -0.1,
          y: -0.05,
        }}
        filter={SHOULD_SPRITE_BLUR.includes(configMode) ? "blur(5px)" : "none"}
      >
        <Sprite />
      </ParallaxWrapper>
      <ParallaxWrapper
        boxProps={{
          bottom: `calc((100vh - ${actionHeight}px) * -0.1)`,
          left: `-20vw`,
          zIndex: 0,
        }}
        offsetMultiplier={{
          x: -0.2,
          y: -0.1,
        }}
        filter={
          SHOULD_BACKGROUND_BLUR.includes(configMode) ? "blur(5px)" : "none"
        }
      >
        <Background />
      </ParallaxWrapper>
      <ParallaxWrapper
        boxProps={{
          bottom: doNotDisturb ? "50%" : "8px",
          left: 0,
          zIndex: 2,
        }}
        offsetMultiplier={{
          x: 0,
          y: 0,
        }}
      >
        <Chat />
      </ParallaxWrapper>
      <ParallaxWrapper
        boxProps={{
          bottom: "100px",
          left: `${marginX + 8}px`,
          zIndex: 2,
        }}
        offsetMultiplier={{
          x: 0,
          y: 0,
        }}
      >
        <Options />
      </ParallaxWrapper>
    </Box>
  );
};

export default ParallaxArea;
