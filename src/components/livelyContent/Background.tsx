import useLayoutStore from "@/store/useLayoutStore";
import { BACKGROUND_URL, DEFAULT_BACKGROUND } from "@/utils/constants";
import { Box } from "@mui/material";

const Background: React.FC = () => {
  const { statusBarHeight, actionHeight } = useLayoutStore();

  return (
    <Box height={`calc((100vh - ${statusBarHeight + actionHeight}px) * 1.2)`}>
      <img
        src={`${BACKGROUND_URL}/${DEFAULT_BACKGROUND}`}
        alt={"background"}
        style={{ height: "100%" }}
      />
    </Box>
  );
};

export default Background;
