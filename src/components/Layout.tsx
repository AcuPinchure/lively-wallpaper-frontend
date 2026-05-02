import { Stack } from "@mui/material";
import { useEffect } from "react";
import StatusBar from "./layout/StatusBar";
import ActionArea from "./layout/ActionArea";
import ParallaxArea from "./layout/ParallaxArea";
import StatusBarHeightConfig from "./config/StatusBarHeightConfig";
import ActionAreaHeightConfig from "./config/ActionAreaHeightConfig";
import MarginXConfig from "./config/MarginXConfig";
import DebugInfo from "./DebugInfo";
import { decideSpriteAndBackground } from "@/utils/scheduler";

const Layout: React.FC = () => {
  useEffect(() => {
    decideSpriteAndBackground();
    const id = setInterval(decideSpriteAndBackground, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <Stack width={"100vw"} height={"100vh"} direction={"column"}>
      <StatusBar />
      <ParallaxArea />
      <ActionArea />
      <StatusBarHeightConfig />
      <ActionAreaHeightConfig />
      <MarginXConfig />
      <DebugInfo />
    </Stack>
  );
};

export default Layout;
