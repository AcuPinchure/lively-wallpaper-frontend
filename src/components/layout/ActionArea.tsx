import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";

const ActionArea: React.FC = () => {
  const { actionHeight } = useLayoutStore();
  return <Box height={`${actionHeight}px`} bgcolor={"primary.main"} />;
};

export default ActionArea;
