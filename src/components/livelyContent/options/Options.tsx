/* eslint-disable react-hooks/exhaustive-deps */
import useChatStore from "@/store/useChatStore";
import { Box, Stack } from "@mui/material";
import MenuItem from "./MenuItem";
import BackButton from "./BackButton";

const Options: React.FC = () => {
  const { options } = useChatStore();

  const optionComponents = options.map((option) => {
    if (option.type === "option") {
      return (
        <Box key={option.text + (option.activeSubscriber?.stateName || "")}>
          <MenuItem {...option} />
        </Box>
      );
    } else {
      return (
        <Box key={"back"}>
          <BackButton onClick={option.onClick} />
        </Box>
      );
    }
  });

  return (
    <Stack
      direction={"column"}
      spacing={2}
      alignItems={"flex-start"}
      justifyContent={"flex-end"}
      height={"400px"}
    >
      {optionComponents}
    </Stack>
  );
};

export default Options;
