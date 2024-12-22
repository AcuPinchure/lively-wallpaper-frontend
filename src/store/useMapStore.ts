import { create } from "zustand";
import { MapStore } from "./types";

const useMapStore = create<MapStore>((set, get) => ({
  loading: false,
  viewBounds: [
    [0, 0],
    [0, 0],
  ],
  markers: [],
  setMarkers: (markers) => set({ markers }),
  fitBounds: () => {
    const bounds = [
      [Infinity, Infinity],
      [-Infinity, -Infinity],
    ] as MapStore["viewBounds"];
    for (const marker of get().markers) {
      bounds[0][0] = Math.min(bounds[0][0], marker.lat);
      bounds[0][1] = Math.min(bounds[0][1], marker.lng);
      bounds[1][0] = Math.max(bounds[1][0], marker.lat);
      bounds[1][1] = Math.max(bounds[1][1], marker.lng);
      const latSize = Math.abs(bounds[1][0] - bounds[0][0]);
      const lngSize = Math.abs(bounds[1][1] - bounds[0][1]);
      bounds[0][0] -= latSize * 0.04;
      bounds[0][1] -= lngSize * 0.02;
      bounds[1][0] += latSize * 0.04;
      bounds[1][1] += lngSize * 0.02;
    }
    console.log(bounds);
    set({ viewBounds: bounds });
  },
  setLoading: (loading) => set({ loading }),
}));

export default useMapStore;
