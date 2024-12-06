import { IconButton } from "@mui/material";
import { BackButtonProps } from "./types";
import { ArrowLeft } from "@phosphor-icons/react";

const BackButton: React.FC<BackButtonProps> = ({ onClick }) => {
  return (
    <IconButton
      onClick={onClick}
      sx={{
        height: "36px",
        width: "36px",
        borderRadius: "18px",
        bgcolor: "background.paper",
        color: "text.primary",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingX: 0,
        fontSize: "1.5rem",
        boxShadow: "2px 2px 10px 0px rgba(0,0,0,0.3)",
        "&:hover": {
          boxShadow: "2px 2px 10px 0px rgba(0,0,0,0.3)",
          bgcolor: "background.paper",
        },
      }}
    >
      <ArrowLeft />
    </IconButton>
  );
};

export default BackButton;
