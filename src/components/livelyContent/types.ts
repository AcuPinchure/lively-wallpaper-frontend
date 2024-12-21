import { SxProps } from "@mui/material";
import React from "react";

export interface ImageWithFallbackProps {
  src: string;
  alt: string;
  onLoading: (loading: boolean) => void;
  width?: React.CSSProperties["width"];
  height?: React.CSSProperties["height"];
  sx?: SxProps;
}
