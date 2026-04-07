/* eslint-disable react-hooks/exhaustive-deps */
import useLayoutStore from "@/store/useLayoutStore";
import { BACKGROUND_URL, FALLBACK_BACKGROUND } from "@/utils/constants";
import { Box } from "@mui/material";
import ImageWithFallback from "./ImageWithFallback";
import useScenarioStore from "@/store/useScenarioStore";
import { useEffect, useState } from "react";
import useChatStore from "@/store/useChatStore";
import { getBackgroundById, getLocationNameById } from "@/utils/dataHelpers";

const Background: React.FC = () => {
  const [hide, setHide] = useState(false);
  const [animationStart, setAnimationStart] = useState(false);

  const { actionHeight, configMode, setLoading, loading } = useLayoutStore();
  const { currBackground, backgroundOverwrite } = useScenarioStore();
  const { setCurrMessage } = useChatStore();

  const displayBackgroundId = backgroundOverwrite ?? currBackground;
  const backgroundItem = displayBackgroundId !== null
    ? getBackgroundById(displayBackgroundId)
    : null;

  const bGSrc = backgroundItem
    ? `${BACKGROUND_URL}/${backgroundItem.file_name}`
    : FALLBACK_BACKGROUND;

  useEffect(() => {
    if (configMode === "background") {
      setAnimationStart(true);
      setTimeout(() => {
        setHide(true);
      }, 500);
    } else {
      setHide(false);
      setTimeout(() => {
        setAnimationStart(false);
      }, 10);
    }
  }, [configMode]);

  useEffect(() => {
    if (configMode === null && backgroundItem) {
      if (loading.background) {
        const locationName = getLocationNameById(backgroundItem.location);
        setCurrMessage(`前往${locationName}中~`);
      } else {
        setCurrMessage("");
      }
    }
  }, [loading.background, configMode, displayBackgroundId]);

  return (
    <Box
      height={`calc((100vh - ${actionHeight}px) * 1.2)`}
      width={`140vw`}
      sx={{
        opacity: animationStart ? 0 : 1,
        scale: animationStart ? 0.5 : 1,
        display: hide ? "none" : "block",
        transition: "opacity 0.5s, scale 0.5s",
      }}
    >
      <ImageWithFallback
        src={bGSrc}
        alt="background"
        width={"100%"}
        height={"100%"}
        onLoading={(loading) => {
          setLoading({ background: loading });
        }}
      />
    </Box>
  );
};

export default Background;
