import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";

const StatusBar: React.FC = () => {
  const { statusBarHeight } = useLayoutStore();

  return (
    <Box
      top={0}
      left={0}
      width={"100%"}
      height={`${statusBarHeight}px`}
      bgcolor={"rgba(0, 0, 0, 0.5)"}
    />
  );
};

export default StatusBar;
