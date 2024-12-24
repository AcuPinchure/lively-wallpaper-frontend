import { BackgroundData, LocationData } from "./types";

export const BACKGROUND_DATA = JSON.parse(
  window.localStorage.getItem("backgroundData")!
) as BackgroundData;

export const LOCATION_DATA = JSON.parse(
  window.localStorage.getItem("locationData")!
) as LocationData;
