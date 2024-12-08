import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";

const StatusBar: React.FC = () => {
  const { statusBarHeight } = useLayoutStore();

  return (
    <Box top={0} left={0} width={"100%"} position={"fixed"} zIndex={10}>
      <Box
        width={"100%"}
        height={`${statusBarHeight}px`}
        sx={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 100%)",
        }}
      />
    </Box>
  );
};

export default StatusBar;
