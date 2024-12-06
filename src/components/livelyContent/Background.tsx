import useLayoutStore from "@/store/useLayoutStore";
import { BACKGROUND_URL, FALLBACK_BACKGROUND } from "@/utils/constants";
import { Box } from "@mui/material";
import ImageWithFallback from "./ImageWithFallback";
import useScenarioStore from "@/store/useScenarioStore";

const Background: React.FC = () => {
  const { actionHeight } = useLayoutStore();
  const { currBackground } = useScenarioStore();

  const bGSrc = currBackground
    ? `${BACKGROUND_URL}/${currBackground}`
    : FALLBACK_BACKGROUND;

  return (
    <Box height={`calc((100vh - ${actionHeight}px) * 1.2)`} width={`140vw`}>
      <ImageWithFallback
        src={bGSrc}
        alt="background"
        width={"100%"}
        height={"100%"}
      />
    </Box>
  );
};

export default Background;
