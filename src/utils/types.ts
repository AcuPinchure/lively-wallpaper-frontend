export interface BackgroundItem {
  id: number;
  name: string;
  file_name: string;
  weather_tags: number[]; // FK of WeatherTag
  sun_tags: number[]; // FK of SunTag
  start_month: number;
  end_month: number;
  location: number; // FK of LocationItem
  hunger: number;
  energy: number;
  social: number;
  happy: number;
  growth: number;
  relax: number;
}

export interface BackgroundData {
  [key: string]: BackgroundItem; // id.toString as key
}

interface LocationItem {
  id: number;
  name: string;
  lat: string;
  lng: string;
}

export interface LocationData {
  [key: string]: LocationItem;
}

export interface SpriteItem {
  id: number;
  name: string;
  file_name: string;
  schedule: number[]; // FK of ScheduleTag
  temperature: number[]; // FK of TemperatureTag
  start_month: number;
  end_month: number;
}

export interface SpriteData {
  [key: string]: SpriteItem; // id.toString as key
}

export interface TemperatureTag {
  id: number;
  name: string;
}

export interface TemperatureData {
  [key: string]: TemperatureTag; // id.toString as key
}

export interface SunTag {
  id: number;
  name: string;
}

export interface SunData {
  [key: string]: SunTag; // id.toString as key
}

export interface WeatherTag {
  id: number;
  name: string;
}

export interface WeatherData {
  [key: string]: WeatherTag; // id.toString as key
}

export interface Schedule {
  id: number;
  is_holiday: boolean;
  variant_id: number;
  schedule_tag: number; // FK of ScheduleTag
  start_time: string; // HH:MM
  end_time: string; // HH:MM
}

export interface ScheduleData {
  [key: string]: Schedule; // id.toString as key
}

export interface ScheduleTag {
  id: number;
  name: string;
  alias_of: number | null; // FK of ScheduleTag — sprite-side tag this aliases to
  backgrounds: number[];
}

export interface ScheduleTagData {
  [key: string]: ScheduleTag; // id.toString as key
}
