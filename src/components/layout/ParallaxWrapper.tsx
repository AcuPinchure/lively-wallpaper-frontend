import { Box } from "@mui/material";
import { ParallaxWrapperProps } from "./types";
import useLayoutStore from "@/store/useLayoutStore";

const ParallaxWrapper: React.FC<ParallaxWrapperProps> = ({
  boxProps,
  offsetMultiplier,
  children,
}) => {
  const { parallax } = useLayoutStore();

  return (
    <Box
      position={"absolute"}
      {...boxProps}
      sx={{
        transition:
          parallax.x + parallax.y === 0 ? "transform 0.5s" : "transform 0.1s",
        transform: `translate(${parallax.x * offsetMultiplier.x}px, ${
          parallax.y * offsetMultiplier.y
        }px)`,
      }}
    >
      {children}
    </Box>
  );
};

export default ParallaxWrapper;
