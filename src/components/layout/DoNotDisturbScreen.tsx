import useLayoutStore from "@/store/useLayoutStore";
import { CUSTOM_EASE } from "@/utils/constants";
import { Box } from "@mui/material";

const DoNotDisturbScreen: React.FC = () => {
  const { doNotDisturb, actionHeight } = useLayoutStore();

  return (
    <Box
      width={"100vw"}
      position={"absolute"}
      bottom={0}
      left={0}
      height={doNotDisturb ? `calc(100vh - ${actionHeight}px)` : 0}
      bgcolor={"secondary.main"}
      sx={{
        transition: "height 0.5s " + CUSTOM_EASE,
        // inset bottom box shadow
        boxShadow: "inset 0px -10px 10px 0px rgba(0,0,0,0.3)",
      }}
      zIndex={2}
      overflow={"hidden"}
    />
  );
};

export default DoNotDisturbScreen;
