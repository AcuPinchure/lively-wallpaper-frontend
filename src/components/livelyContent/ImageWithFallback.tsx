import { useState, useEffect } from "react";
import { ImageWithFallbackProps } from "./types";
import { Box } from "@mui/material";

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  width,
  height,
  sx,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.src = src;

    const handleLoad = () => {
      setIsError(false);
      setCurrentSrc(src);
    };

    const handleError = () => {
      setIsError(true);
    };

    img.addEventListener("load", handleLoad);
    img.addEventListener("error", handleError);

    return () => {
      img.removeEventListener("load", handleLoad);
      img.removeEventListener("error", handleError);
    };
  }, [src]);

  return (
    <Box sx={sx} width={width} height={height}>
      {isError && !currentSrc ? (
        <div>image failed to load</div>
      ) : (
        <img
          src={currentSrc}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}
    </Box>
  );
};

export default ImageWithFallback;
