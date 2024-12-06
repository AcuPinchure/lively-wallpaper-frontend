import { Stack } from "@mui/material";
import Avatar from "./Avatar";
import useLayoutStore from "@/store/useLayoutStore";
import ChatMessage from "./ChatMessage";

const Chat: React.FC = () => {
  const { marginX } = useLayoutStore();

  return (
    <Stack
      direction={"row"}
      justifyContent={"center"}
      alignItems={"flex-end"}
      width={`calc(100vw - ${marginX * 2}px)`}
      marginX={`${marginX}px`}
      marginY={1}
    >
      <Avatar />
      <ChatMessage />
    </Stack>
  );
};

export default Chat;
