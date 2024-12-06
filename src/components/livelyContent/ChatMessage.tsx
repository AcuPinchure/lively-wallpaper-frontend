import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import { Stack } from "@mui/material";
import Typewriter from "../TypewritingText";

const ChatMessage: React.FC = () => {
  const { currMessage, expand } = useChatStore();

  const { marginX } = useLayoutStore();

  const displayMessage = expand ? "" : currMessage;

  return (
    <Stack
      direction={"column"}
      justifyContent={"center"}
      alignItems={"flex-start"}
      borderRadius={1}
      padding={displayMessage.length > 0 ? 1 : 0}
      boxShadow={"2px 2px 10px 0px rgba(0,0,0,0.3)"}
      bgcolor={"background.paper"}
      overflow={"hidden"}
      ml={displayMessage.length > 0 ? 2 : 0}
      width={
        displayMessage.length > 0 ? `calc(100vw - ${marginX * 2}px - 72px)` : 0
      }
      minHeight={"48px"}
      sx={{
        transition: "width 0.3s",
      }}
    >
      <Typewriter text={displayMessage} />
    </Stack>
  );
};

export default ChatMessage;
