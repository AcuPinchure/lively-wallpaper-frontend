import { Box, Button } from "@mui/material";
import { MenuItemProps } from "./types";
import { useEffect, useState } from "react";
import { CUSTOM_EASE } from "@/utils/constants";

const MenuItem: React.FC<MenuItemProps> = ({
  text,
  endIcon,
  active,
  onClick,
  delay = 0,
}) => {
  const [isSlidingOut, setIsSlidingOut] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsSlidingOut(false);
    }, delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <Box
      sx={{
        transform: isSlidingOut ? "translateX(-100vw)" : "translateX(0)",
        transition: "transform 0.3s " + CUSTOM_EASE,
      }}
    >
      <Button
        onClick={onClick}
        sx={{
          height: "36px",
          width: "180px",
          borderRadius: "18px",
          bgcolor: active ? "secondary.main" : "background.paper",
          color: active ? "text.secondary" : "text.primary",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingX: "14px",
          boxShadow: "2px 2px 10px 0px rgba(0,0,0,0.3)",
          "&:hover": {
            boxShadow: "2px 2px 10px 0px rgba(0,0,0,0.3)",
          },
        }}
      >
        {text}
        {endIcon}
      </Button>
    </Box>
  );
};

export default MenuItem;
