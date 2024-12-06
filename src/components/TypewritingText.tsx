import React, { useState, useEffect } from "react";
import Typography from "@mui/material/Typography";
import { TypewriterProps } from "./types";

const Typewriter: React.FC<TypewriterProps> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setTypingIndex(0);
  }, [text]);

  useEffect(() => {
    if (typingIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[typingIndex]);
        setTypingIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [text, typingIndex]);

  return <Typography variant="body1">{displayedText}</Typography>;
};

export default Typewriter;
