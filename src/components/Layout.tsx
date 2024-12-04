import { Stack } from "@mui/material";
import StatusBar from "@/components/layout/StatusBar";
import ActionArea from "./layout/ActionArea";
import ParallaxArea from "./layout/ParallaxArea";
import StatusBarHeightConfig from "./config/StatusBarHeightConfig";
import ActionAreaHeightConfig from "./config/ActionAreaHeightConfig";
import MarginXConfig from "./config/MarginXConfig";
import DebugInfo from "./DebugInfo";

const Layout: React.FC = () => {
  return (
    <Stack width={"100vw"} height={"100vh"} direction={"column"}>
      <DebugInfo />
      <StatusBar />
      <ParallaxArea />
      <ActionArea />
      <StatusBarHeightConfig />
      <ActionAreaHeightConfig />
      <MarginXConfig />
    </Stack>
  );
};

export default Layout;
