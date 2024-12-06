import { Box } from "@mui/material";
import { ParallaxWrapperProps } from "./types";
import useLayoutStore from "@/store/useLayoutStore";

const ParallaxWrapper: React.FC<ParallaxWrapperProps> = ({
  boxProps,
  filter,
  offsetMultiplier,
  children,
}) => {
  const { parallax } = useLayoutStore();

  const transitions = [
    parallax.x + parallax.y === 0 ? "transform 0.5s" : "transform 0.1s",
    "bottom 0.5s",
    "left 0.5s",
    "filter 0.5s",
  ];

  const transforms = [
    `${parallax.x * offsetMultiplier.x}px`,
    `${parallax.y * offsetMultiplier.y}px)`,
  ];

  return (
    <Box
      position={"absolute"}
      {...boxProps}
      sx={{
        transition: transitions.join(", "),
        transform: `translate(${transforms.join(", ")}`,
        filter,
      }}
    >
      {children}
    </Box>
  );
};

export default ParallaxWrapper;
