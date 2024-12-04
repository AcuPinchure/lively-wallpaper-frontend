import { Stack } from "@mui/material";
import StatusBar from "@/components/layout/StatusBar";
import ActionArea from "./layout/ActionArea";
import ParallaxArea from "./layout/ParallaxArea";

const Layout: React.FC = () => {
  return (
    <Stack width={"100vw"} height={"100vh"} direction={"column"}>
      <StatusBar />
      <ParallaxArea />
      <ActionArea />
    </Stack>
  );
};

export default Layout;
