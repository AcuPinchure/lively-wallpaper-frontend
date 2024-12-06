import { BoxProps } from "@mui/material";

export interface ParallaxWrapperProps {
  boxProps: Omit<BoxProps, "position" | "sx">;
  filter?: React.CSSProperties["filter"];
  offsetMultiplier: {
    x: number;
    y: number;
  };
  children?: React.ReactNode;
}
