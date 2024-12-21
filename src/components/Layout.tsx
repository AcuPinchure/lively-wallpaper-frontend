import { Stack } from "@mui/material";
import StatusBar from "./layout/StatusBar";
import ActionArea from "./layout/ActionArea";
import ParallaxArea from "./layout/ParallaxArea";
import StatusBarHeightConfig from "./config/StatusBarHeightConfig";
import ActionAreaHeightConfig from "./config/ActionAreaHeightConfig";
import MarginXConfig from "./config/MarginXConfig";

const Layout: React.FC = () => {
  return (
    <Stack width={"100vw"} height={"100vh"} direction={"column"}>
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
