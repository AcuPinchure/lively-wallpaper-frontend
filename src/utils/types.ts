interface BackgroundItem {
  path: string[];
  sky: string[];
  file_name: string;
  name: string;
  location: string;
}

export interface BackgroundData {
  [key: string]: BackgroundItem;
}

interface LocationItem {
  location_name: string;
  lat: string;
  lng: string;
}

export interface LocationData {
  [key: string]: LocationItem;
}

interface SpriteItem {
  name: string;
  file_name: string;
  schedule: string[];
  temperature: string[];
  season: string[];
}

export interface SpriteData {
  [key: string]: SpriteItem;
}
