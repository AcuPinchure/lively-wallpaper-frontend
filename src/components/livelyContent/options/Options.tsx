import useChatStore from "@/store/useChatStore";
import { Stack } from "@mui/material";
import MenuItem from "./MenuItem";
import BackButton from "./BackButton";

const Options: React.FC = () => {
  const { options } = useChatStore();

  const optionComponents = options.map((option, index) => {
    if (option.type === "option") {
      return (
        <MenuItem
          {...option}
          key={option.text + (option.activeSubscriber?.stateName || "")}
          delay={index * 50}
        />
      );
    } else {
      return <BackButton onClick={option.onClick} key={"back"} />;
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
