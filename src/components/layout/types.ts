import { BoxProps } from "@mui/material";

export interface ParallaxWrapperProps {
  boxProps: Omit<BoxProps, "position" | "sx">;
  offsetMultiplier: {
    x: number;
    y: number;
  };
  children?: React.ReactNode;
}
