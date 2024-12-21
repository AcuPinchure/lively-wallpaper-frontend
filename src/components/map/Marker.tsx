import { Typography } from "@mui/material";
import { Marker, useMapEvent, Tooltip } from "react-leaflet";
import { MarkerProps } from "./types";
import { Icon } from "leaflet";

const MapMarker: React.FC<MarkerProps> = ({ isHere, position }) => {
  useMapEvent("click", (e) => {
    console.log(e);
    console.log("Map clicked");
  });

  return (
    <Marker
      position={position}
      icon={
        isHere
          ? new Icon({
              iconUrl: "/public/logo/bushiroad.png",
              iconSize: [300 / 6, 357 / 6],
              iconAnchor: [300 / 10, 357 / 6],
            })
          : new Icon({
              iconUrl: "/public/logo/marker.png",
              iconSize: [300 / 6, 357 / 6],
              iconAnchor: [300 / 10, 357 / 6],
            })
      }
    >
      <Tooltip
        direction="top"
        offset={isHere ? [0, -60] : [-15, -20]}
        opacity={1}
        permanent
      >
        <Typography variant="body2">櫻坂邸</Typography>
      </Tooltip>
    </Marker>
  );
};

export default MapMarker;
