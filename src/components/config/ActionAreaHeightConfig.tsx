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

const ActionAreaHeightConfig: React.FC = () => {
  const { setActionHeight, actionHeight, setConfigMode, configMode } =
    useLayoutStore();

  function handleClose() {
    setConfigMode("UI");
  }

  return (
    <Dialog
      open={configMode === "actionHeight"}
      onClose={handleClose}
      sx={{
        "& .MuiDialog-container": {
          alignItems: "flex-start",
        },
      }}
    >
      <Box
        position={"fixed"}
        bottom={0}
        left={0}
        bgcolor={"error.main"}
        textAlign={"center"}
        width={"100vw"}
        height={`${actionHeight}px`}
      >
        <Typography
          variant="body1"
          textAlign={"center"}
          position={"absolute"}
          top={"-2rem"}
          width={"100%"}
          color="text.secondary"
          fontWeight={"bold"}
        >
          Current Height: {actionHeight}px
        </Typography>
      </Box>
      <DialogTitle>Adjust Action Area Height</DialogTitle>
      <DialogContent>
        <Stack direction={"row"} spacing={2} justifyContent={"center"} my={2}>
          <IconButton
            onClick={() => setActionHeight(actionHeight + 5)}
            size="large"
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => setActionHeight(actionHeight - 5)}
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

export default ActionAreaHeightConfig;
