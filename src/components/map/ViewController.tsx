import useMapStore from "@/store/useMapStore";
import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { loadMarkerFromLocation } from "@/utils/configHandlers/handleBackgroundMenu";

const MapViewController: React.FC = () => {
  const map = useMap();
  const { viewBounds, markers } = useMapStore();

  useEffect(() => {
    if (
      viewBounds[0][0] === viewBounds[1][0] &&
      viewBounds[0][1] === viewBounds[1][1]
    ) {
      map.setView([viewBounds[0][0], viewBounds[0][1]], 12);
    } else {
      map.fitBounds(viewBounds);
    }
  }, [viewBounds, map]);

  useEffect(() => {
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });
    markers.forEach((marker) => {
      const markerNameSplit = marker.name.split("/");
      L.marker([marker.lat, marker.lng], {
        icon: new L.Icon(
          marker.isInit
            ? {
                iconUrl: "/logo/bushiroad.png",
                iconSize: [300 / 6, 357 / 6],
                iconAnchor: [300 / 10, 357 / 6],
              }
            : {
                iconUrl: marker.isHere
                  ? "/logo/bushiroad.png"
                  : "/logo/marker.png",
                iconSize: [300 / 16, 357 / 16],
                iconAnchor: [10, 17],
              }
        ),
      })
        .addTo(map)
        .bindTooltip(markerNameSplit[markerNameSplit.length - 1], {
          direction: "top",
          offset: marker.isInit ? [0, -50] : [0, -5],
          opacity: 1,
          permanent: true,
        })
        .on("click", () => {
          loadMarkerFromLocation(marker.name);
        });
    });
  }, [markers, map]);

  return null;
};

export default MapViewController;
