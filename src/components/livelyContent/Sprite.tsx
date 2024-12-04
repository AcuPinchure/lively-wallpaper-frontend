import useLayoutStore from "@/store/useLayoutStore";
import { DEFAULT_DRESS, SPRITE_DRESS_URL } from "@/utils/constants";
import { Box } from "@mui/material";

const Sprite: React.FC = () => {
  const { statusBarHeight, actionHeight } = useLayoutStore();

  return (
    <Box height={`calc(100vh - ${statusBarHeight + actionHeight}px)`}>
      <img
        src={`${SPRITE_DRESS_URL}/${DEFAULT_DRESS}`}
        alt={"sprite"}
        style={{ height: "100%" }}
      />
    </Box>
  );
};

export default Sprite;
