import useLayoutStore from "@/store/useLayoutStore";
import SettingsIcon from "@mui/icons-material/Settings";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  ClickAwayListener,
  IconButton,
  Stack,
} from "@mui/material";
import { useState } from "react";

const StatusBar: React.FC = () => {
  const { statusBarHeight, setConfigMode } = useLayoutStore();

  const [expand, setExpand] = useState(false);

  const height = expand ? 100 : 40;

  function handleToggleExpand() {
    setExpand((prev) => !prev);
  }

  function handleSetMode(mode: "statusBar" | "marginX" | "actionHeight") {
    setConfigMode(mode);
    setExpand(false);
  }

  return (
    <ClickAwayListener onClickAway={() => setExpand(false)}>
      <Box top={0} left={0} width={"100%"} position={"fixed"} zIndex={10}>
        <Box
          width={"100%"}
          height={`${statusBarHeight}px`}
          sx={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 100%)",
          }}
        />
        <Stack
          direction={"column"}
          justifyContent={"flex-end"}
          alignItems={"flex-end"}
          height={`${height}px`}
          sx={{
            transition: "height 0.2s",
            overflow: "hidden",
          }}
        >
          <Stack
            direction={"row"}
            justifyContent={"center"}
            width={"100%"}
            spacing={2}
            padding={1}
          >
            <Button
              onClick={() => {
                handleSetMode("statusBar");
              }}
              variant={"contained"}
              color="secondary"
            >
              StatusBar
            </Button>
            <Button
              onClick={() => {
                handleSetMode("marginX");
              }}
              variant={"contained"}
              color="secondary"
            >
              MarginX
            </Button>
            <Button
              onClick={() => {
                handleSetMode("actionHeight");
              }}
              variant={"contained"}
              color="secondary"
            >
              ActionHeight
            </Button>
          </Stack>
          <IconButton onClick={handleToggleExpand} color="secondary">
            {expand ? <CloseIcon /> : <SettingsIcon />}
          </IconButton>
        </Stack>
      </Box>
    </ClickAwayListener>
  );
};

export default StatusBar;
