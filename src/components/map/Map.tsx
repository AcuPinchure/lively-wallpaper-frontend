/* eslint-disable react-hooks/exhaustive-deps */
import useLayoutStore from "@/store/useLayoutStore";
import { Box, Stack } from "@mui/material";
import { MapContainer, TileLayer } from "react-leaflet";
import useScenarioStore from "@/store/useScenarioStore";
import { BACKGROUND_DATA, LOCATION_DATA } from "@/utils/constants";
import useMapStore from "@/store/useMapStore";
import { useEffect } from "react";
import MapViewController from "./ViewController";

const Map: React.FC = () => {
  const { configMode } = useLayoutStore();
  const { currBackground, backgroundOverwrite } = useScenarioStore();

  const { loading, setMarkers, fitBounds, setLoading } = useMapStore();

  const animationStart = configMode === "background";

  const backgroundPath =
    backgroundOverwrite ||
    currBackground ||
    "nijigasaki/home/shizuku/sk4iht_0.jpg";

  const backgroundData =
    BACKGROUND_DATA[backgroundPath as keyof typeof BACKGROUND_DATA];

  useEffect(() => {
    if (configMode === null) {
      setTimeout(() => {
        const locationCoords: [number, number] = [
          parseFloat(LOCATION_DATA[backgroundData.location].lat),
          parseFloat(LOCATION_DATA[backgroundData.location].lng),
        ];
        setMarkers([
          {
            name: backgroundData.location,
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
  }, [configMode]);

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
