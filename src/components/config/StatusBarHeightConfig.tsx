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

const StatusBarHeightConfig: React.FC = () => {
  const { setStatusBarHeight, statusBarHeight, setConfigMode, configMode } =
    useLayoutStore();

  function handleClose() {
    setConfigMode(null);
  }

  return (
    <Dialog open={configMode === "statusBar"} onClose={handleClose}>
      <Box
        position={"fixed"}
        top={0}
        left={0}
        bgcolor={"error.main"}
        textAlign={"center"}
        width={"100vw"}
        height={`${statusBarHeight}px`}
      >
        <Typography variant="body1" textAlign={"center"}>
          Current Height: {statusBarHeight}px
        </Typography>
      </Box>
      <DialogTitle>Adjust Status Bar Height</DialogTitle>
      <DialogContent>
        <Stack direction={"row"} spacing={2} justifyContent={"center"} my={2}>
          <IconButton
            onClick={() => setStatusBarHeight(statusBarHeight + 5)}
            size="large"
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => setStatusBarHeight(statusBarHeight - 5)}
            size="large"
          >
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

export default StatusBarHeightConfig;
