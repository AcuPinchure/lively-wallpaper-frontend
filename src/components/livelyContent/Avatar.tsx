import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import { CUSTOM_EASE } from "@/utils/constants";
import handleBackgroundMenu from "@/utils/configHandlers/handleBackgroundMenu";
import handleDressMenu from "@/utils/configHandlers/handleDressMenu";
import { Box, ClickAwayListener, Stack } from "@mui/material";
import {
  BellSimpleSlash,
  ChatCircleDots,
  CoatHanger,
  Gear,
  ImageSquare,
} from "@phosphor-icons/react";
import handleUIMenu from "@/utils/configHandlers/handleUIMenu";

const Avatar: React.FC = () => {
  const {
    loading,
    online,
    expand,
    currMessage,
    setCurrMessage,
    setLoading,
    setExpand,
    setExpression,
    setOnline,
    setOptions,
  } = useChatStore();

  const { setConfigMode, configMode } = useLayoutStore();

  const { doNotDisturb, setDoNotDisturb } = useLayoutStore();

  function handleExpandAvatar() {
    setExpand(true);
  }

  function handleCollapseAvatar() {
    closeChat();
    setExpand(false);
    setConfigMode(null);
    setOptions([]);
  }

  function handleActivateDoNotDisturb() {
    setOnline(false);
    setDoNotDisturb(true);
  }

  function handleDeactivateDoNotDisturb() {
    setOnline(true);
    setDoNotDisturb(false);
  }

  function openChat() {
    handleCollapseAvatar();
    setLoading(true);
    setTimeout(() => {
      setCurrMessage("你好，我是桜坂しずく，請多指教，先輩～");
      setExpression("glad");
      setLoading(false);
    }, 2000);
  }

  function closeChat() {
    setCurrMessage("");
    setExpression("default");
  }

  function handleClickMenu(func: () => void) {
    handleCollapseAvatar();
    func();
  }

  function handleOpenDressMenu() {
    setCurrMessage("咦？前輩要幫我挑衣服？");
    setExpression("shock");
    handleDressMenu();
  }

  let avatarOnClick: () => void;

  if (doNotDisturb) {
    avatarOnClick = handleDeactivateDoNotDisturb;
  } else if (!expand && configMode === null && currMessage === "") {
    avatarOnClick = handleExpandAvatar;
  } else {
    avatarOnClick = handleCollapseAvatar;
  }

  const handleClickAway =
    configMode === null && currMessage === "" ? handleCollapseAvatar : () => {};

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box
        height={"48px"}
        minWidth={"48px"}
        borderRadius={"24px"}
        position={"relative"}
        bgcolor={"background.paper"}
        boxShadow={"2px 2px 10px 0px rgba(0,0,0,0.3)"}
        sx={{
          "&::after": {
            content: '"專注模式"',
            position: "absolute",
            bottom: "-3rem",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",
            textAlign: "center",
            fontSize: "1.25rem",
            transition: "opacity 1s " + CUSTOM_EASE,
            opacity: doNotDisturb ? 0.6 : 0,
          },
        }}
      >
        <Box
          width={"56px"}
          height={"56px"}
          borderRadius={"50%"}
          position={"absolute"}
          top={"-4px"}
          left={"-4px"}
          sx={{
            display: "block",
            background:
              "conic-gradient(var(--mui-palette-background-paper),var(--mui-palette-secondary-main))",
            opacity: loading ? 1 : 0,
            animation: "rotate 0.7s linear infinite",
            cursor: "pointer",
            transition: "width 0.3s " + CUSTOM_EASE,
          }}
        />
        <Box
          onClick={avatarOnClick}
          width={"48px"}
          height={"48px"}
          borderRadius={"24px"}
          bgcolor={"background.paper"}
          position={"absolute"}
          zIndex={1}
        >
          <img
            src="/logo/shizuku.webp"
            alt="avatar"
            style={{
              filter: online ? "none" : "grayscale(100%)",
              width: "30px",
              height: "30px",
              position: "absolute",
              inset: "9px",
            }}
          />
        </Box>
        <Box
          overflow={"hidden"}
          height={"48px"}
          width={expand ? "280px" : "48px"}
          position={"relative"}
          sx={{
            transition: "width 0.3s " + CUSTOM_EASE,
          }}
        >
          <Stack
            position={"absolute"}
            top={0}
            left={0}
            direction={"row"}
            justifyContent={"flex-start"}
            alignItems={"center"}
            height={"48px"}
            width={"280px"}
            borderRadius={"24px"}
            spacing={2}
            fontSize={"30px"}
            color={"secondary.main"}
            paddingLeft={"56px"}
          >
            <ChatCircleDots onClick={() => handleClickMenu(openChat)} />
            <Gear onClick={() => handleClickMenu(handleUIMenu)} />
            <CoatHanger onClick={() => handleClickMenu(handleOpenDressMenu)} />
            <ImageSquare
              onClick={() => handleClickMenu(handleBackgroundMenu)}
            />
            <BellSimpleSlash
              onClick={() => handleClickMenu(handleActivateDoNotDisturb)}
            />
          </Stack>
        </Box>
      </Box>
    </ClickAwayListener>
  );
};

export default Avatar;
