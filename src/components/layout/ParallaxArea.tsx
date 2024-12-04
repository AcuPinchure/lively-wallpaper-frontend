import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";
import { useEffect } from "react";
import Sprite from "@/components/livelyContent/Sprite";
import ParallaxWrapper from "./ParallaxWrapper";
import Background from "../livelyContent/Background";

const ParallaxArea: React.FC = () => {
  const {
    setParallaxOffset,
    setParallaxStart,
    resetParallax,
    statusBarHeight,
    marginX,
    actionHeight,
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
      <ParallaxWrapper
        boxProps={{
          top: "50%",
          left: "50%",
          width: "30px",
          height: "30px",
          borderRadius: "50%",
          bgcolor: "red",
          zIndex: 2,
        }}
        offsetMultiplier={{
          x: 0.5,
          y: 0.5,
        }}
      />
      <ParallaxWrapper
        boxProps={{
          bottom: "-20px",
          left: 0,
          zIndex: 1,
        }}
        offsetMultiplier={{
          x: 0.3,
          y: 0.15,
        }}
      >
        <Sprite />
      </ParallaxWrapper>
      <ParallaxWrapper
        boxProps={{
          bottom: `calc((100vh - ${statusBarHeight + actionHeight}px) * -0.1)`,
          left: `calc((100vh - ${statusBarHeight + actionHeight}px) * -1)`,
          zIndex: 0,
        }}
        offsetMultiplier={{
          x: 0.1,
          y: 0.05,
        }}
      >
        <Background />
      </ParallaxWrapper>
    </Box>
  );
};

export default ParallaxArea;
