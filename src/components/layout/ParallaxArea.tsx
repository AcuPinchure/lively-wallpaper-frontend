import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";
import { useEffect } from "react";

const ParallaxArea: React.FC = () => {
  const { setParallaxOffset, setParallaxStart, resetParallax, parallax } =
    useLayoutStore();

  const MOVE_MULTIPLIER = 0.3;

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
    <Box flex={1} position={"relative"}>
      <p>Parallax X: {parallax.x}</p>
      <p> Parallax Y: {parallax.y}</p>
      <Box
        position={"absolute"}
        top={"50%"}
        left={"50%"}
        width={"30px"}
        height={"30px"}
        borderRadius={"50%"}
        bgcolor={"red"}
        style={{
          transform: `translate(${parallax.x * MOVE_MULTIPLIER}px, ${
            parallax.y * MOVE_MULTIPLIER
          }px)`,
        }}
        sx={{
          transition: "transform 0.1s",
        }}
      />
    </Box>
  );
};

export default ParallaxArea;
