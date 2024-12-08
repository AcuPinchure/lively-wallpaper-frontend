import useLayoutStore from "@/store/useLayoutStore";
import { Add, Remove } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

const MarginXConfig: React.FC = () => {
  const { setMarginX, marginX, setConfigMode, configMode } = useLayoutStore();

  function handleClose() {
    setConfigMode("UI");
  }

  return (
    <Dialog open={configMode === "marginX"} onClose={handleClose}>
      <Stack
        direction={"row"}
        position={"fixed"}
        top={0}
        left={0}
        width={"100vw"}
      >
        <Box height={"100vh"} width={`${marginX}px`} bgcolor={"error.main"} />
        <Stack flex={1} direction={"column"} alignItems={"center"}>
          <Typography
            variant="body1"
            textAlign={"center"}
            position={"absolute"}
            top={10}
            color="white"
            fontWeight={"bold"}
          >
            Current Size: {marginX}px
          </Typography>
        </Stack>
        <Box height={"100vh"} width={`${marginX}px`} bgcolor={"error.main"} />
      </Stack>
      <DialogTitle>Adjust MarginX Size</DialogTitle>
      <DialogContent>
        <Stack direction={"row"} spacing={2} justifyContent={"center"} my={2}>
          <IconButton onClick={() => setMarginX(marginX + 1)} size="large">
            <Add />
          </IconButton>
          <IconButton onClick={() => setMarginX(marginX - 1)} size="large">
            <Remove />
          </IconButton>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MarginXConfig;
