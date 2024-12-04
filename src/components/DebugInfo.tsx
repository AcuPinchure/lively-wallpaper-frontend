import useLayoutStore from "@/store/useLayoutStore";
import { Box } from "@mui/material";

const DebugInfo: React.FC = () => {
  const { parallax, statusBarHeight, marginX } = useLayoutStore();

  return (
    <Box position={"fixed"} top={`${statusBarHeight}px`} left={`${marginX}px`}>
      <ul>
        <li>Parallax X: {parallax.x}</li>
        <li> Parallax Y: {parallax.y}</li>
        <li>Local Storage: {window.localStorage.getItem("actionHeight")}</li>
      </ul>
    </Box>
  );
};

export default DebugInfo;
