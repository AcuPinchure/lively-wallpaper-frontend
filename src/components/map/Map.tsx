/* eslint-disable react-hooks/exhaustive-deps */
import useLayoutStore from "@/store/useLayoutStore";
import { Box, Stack } from "@mui/material";
import { MapContainer, TileLayer } from "react-leaflet";
import useScenarioStore from "@/store/useScenarioStore";
import useMapStore from "@/store/useMapStore";
import { useEffect } from "react";
import MapViewController from "./ViewController";
import { getBackgroundById, getLocationById, getLocationNameById } from "@/utils/dataHelpers";

const Map: React.FC = () => {
  const { configMode } = useLayoutStore();
  const { currBackground, backgroundOverwrite } = useScenarioStore();

  const { loading, setMarkers, fitBounds, setLoading } = useMapStore();

  const animationStart = configMode === "background";

  const bgId = backgroundOverwrite ?? currBackground;
  const backgroundData = bgId !== null ? getBackgroundById(bgId) : null;

  useEffect(() => {
    if (configMode === null && backgroundData) {
      setTimeout(() => {
        const location = getLocationById(backgroundData.location);
        const locationCoords: [number, number] = [
          parseFloat(location.lat),
          parseFloat(location.lng),
        ];
        setMarkers([
          {
            name: getLocationNameById(backgroundData.location),
            isHere: true,
            isInit: true,
            lat: locationCoords[0],
            lng: locationCoords[1],
          },
        ]);
        setLoading(false);
        fitBounds();
      }, 1000);
    }
  }, [configMode, bgId]);

  return (
    <Box
      width={"100%"}
      height={"100%"}
      sx={{
        scale: animationStart ? 1 : 3,
        transition: "scale 0.5s",
      }}
      position={"relative"}
    >
      <MapContainer
        zoomControl={false}
        scrollWheelZoom={false}
        dragging={false}
        style={{
          height: "100%",
          width: "100%",
        }}
        attributionControl={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png" />
        <MapViewController />
      </MapContainer>
      {loading && (
        <Stack
          position={"absolute"}
          top={0}
          left={0}
          width={"100%"}
          height={"100%"}
          justifyContent={"center"}
          alignItems={"center"}
          zIndex={500}
          sx={{
            backdropFilter: "blur(10px)",
          }}
        ></Stack>
      )}
    </Box>
  );
};

export default Map;
