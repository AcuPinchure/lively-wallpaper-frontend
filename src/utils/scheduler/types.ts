export interface Coords {
  lng: number;
  lat: number;
}

export interface BackgroundAttribute {
  id: number;
  name: string;
  file_name: string;
  weather_tags: number[];
  sun_tags: number[];
  start_month: number;
  end_month: number;
  location: number;
  schedule: number;
}

export interface Schedule {
  is_holiday: boolean;
  variant_id: number;
  schedule_tag: number;
  start_time: string;
  end_time: string;
}
