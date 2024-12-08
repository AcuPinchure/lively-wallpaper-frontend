import { Box, Button } from "@mui/material";
import { MenuItemProps } from "./types";
import useScenarioStore from "@/store/useScenarioStore";
import useChatStore from "@/store/useChatStore";
import { useEffect, useState } from "react";
import { CUSTOM_EASE } from "@/utils/constants";

const MenuItem: React.FC<MenuItemProps> = ({
  text,
  endIcon,
  activeSubscriber,
  onClick,
  delay = 0,
}) => {
  const [isSlidingOut, setIsSlidingOut] = useState(true);

  const { dressOverwrite, backgroundOverwrite } = useScenarioStore();
  const { expressionOverwrite } = useChatStore();

  const SUBSCRIBE_MAP = {
    expressionOverwrite,
    dressOverwrite,
    backgroundOverwrite,
  };

  const active = activeSubscriber
    ? SUBSCRIBE_MAP[activeSubscriber.stateName] === activeSubscriber.value
    : false;

  console.log("activeSubscriber", activeSubscriber);
  console.log("dressOverwrite", dressOverwrite);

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
          width: "170px",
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
