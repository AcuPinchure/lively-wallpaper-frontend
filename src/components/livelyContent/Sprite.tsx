import useChatStore from "@/store/useChatStore";
import useLayoutStore from "@/store/useLayoutStore";
import {
  FALLBACK_SPRITE_DRESS,
  SPRITE_DRESS_URL,
  SPRITE_FACE_MAP,
  SPRITE_FACE_URL,
} from "@/utils/constants";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import ImageWithFallback from "./ImageWithFallback";
import useScenarioStore from "@/store/useScenarioStore";
import { getSpriteById } from "@/utils/dataHelpers";

const Sprite: React.FC = () => {
  const [faceShuffle, setFaceShuffle] = useState<number>(0);
  const [action, setAction] = useState<
    "jump 0.3s linear" | "shake 0.5s linear" | null
  >(null);

  const { actionHeight, setLoading, loading } = useLayoutStore();
  const { expression, expressionOverwrite } = useChatStore();
  const { currDress, dressOverwrite } = useScenarioStore();

  const displayExpression = expressionOverwrite || expression;

  const displaySpriteId = dressOverwrite || currDress;
  const spriteItem = displaySpriteId ? getSpriteById(displaySpriteId) : null;

  let dressSrc: string;

  if (spriteItem) {
    dressSrc = `${SPRITE_DRESS_URL}/${spriteItem.file_name}`;
  } else {
    dressSrc = FALLBACK_SPRITE_DRESS;
  }

  function shuffleFace() {
    setTimeout(() => {
      setFaceShuffle(1);
    }, 100);
    setTimeout(() => {
      setFaceShuffle(2);
    }, 200);
    setTimeout(() => {
      setFaceShuffle(0);
    }, 300);
  }

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    function scheduleShuffle() {
      const intervalRange = [1000, 5000];
      const randomInterval =
        Math.random() * (intervalRange[1] - intervalRange[0]) +
        intervalRange[0];
      timeoutId = setTimeout(() => {
        shuffleFace();
        scheduleShuffle();
      }, randomInterval);
    }

    scheduleShuffle();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (["angry", "sad"].includes(displayExpression)) {
      setAction("shake 0.5s linear");
      setTimeout(() => {
        setAction(null);
      }, 1000);
    } else if (["shock", "glad"].includes(displayExpression)) {
      setAction("jump 0.3s linear");
      setTimeout(() => {
        setAction(null);
      }, 1000);
    } else {
      setAction(null);
    }
  }, [displayExpression]);

  const SPRITE_FACES = [
    ...SPRITE_FACE_MAP.angry.map((face, index) => (
      <img
        key={face}
        src={`${SPRITE_FACE_URL}/${face}`}
        alt={`sprite_angry_${index}`}
        style={{
          height: "100%",
          opacity:
            displayExpression === "angry" && faceShuffle === index ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
    )),
    ...SPRITE_FACE_MAP.shock.map((face, index) => (
      <img
        key={face}
        src={`${SPRITE_FACE_URL}/${face}`}
        alt={`sprite_shock_${index}`}
        style={{
          height: "100%",
          opacity:
            displayExpression === "shock" && faceShuffle === index ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
    )),
    ...SPRITE_FACE_MAP.glad.map((face, index) => (
      <img
        key={face}
        src={`${SPRITE_FACE_URL}/${face}`}
        alt={`sprite_glad_${index}`}
        style={{
          height: "100%",
          opacity:
            displayExpression === "glad" && faceShuffle === index ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
    )),
    ...SPRITE_FACE_MAP.sad.map((face, index) => (
      <img
        key={face}
        src={`${SPRITE_FACE_URL}/${face}`}
        alt={`sprite_sad_${index}`}
        style={{
          height: "100%",
          opacity: displayExpression === "sad" && faceShuffle === index ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
    )),
    ...SPRITE_FACE_MAP.default.map((face, index) => (
      <img
        key={face}
        src={`${SPRITE_FACE_URL}/${face}`}
        alt={`sprite_default_${index}`}
        style={{
          height: "100%",
          opacity:
            displayExpression === "default" && faceShuffle === index ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />
    )),
  ];

  return (
    <Box
      height={`calc(100vh - ${actionHeight}px)`}
      width={`calc((100vh - ${actionHeight}px) / 2)`}
      position={"relative"}
      sx={{
        animation: action || "none",
      }}
    >
      <Box
        position={"relative"}
        width={"100%"}
        height={"100%"}
        sx={{
          filter: loading.sprite ? "blur(5px) brightness(0.5)" : "none",
          transition: "filter 0.25s",
        }}
      >
        <ImageWithFallback
          src={dressSrc}
          alt="sprite_dress"
          width={"100%"}
          height={"100%"}
          onLoading={(loading) => {
            setLoading({ sprite: loading });
          }}
        />
        {SPRITE_FACES}
      </Box>
      {loading.sprite && (
        <Typography
          variant={"h6"}
          color="textSecondary"
          textAlign={"center"}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          換裝中...
        </Typography>
      )}
    </Box>
  );
};

export default Sprite;
