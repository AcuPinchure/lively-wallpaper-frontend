import type { OpenWeatherOneCallResponse, WeatherInfo } from "./types";

const formatLocalTime = (unixSeconds: number, offsetSeconds: number): string => {
  const d = new Date((unixSeconds + offsetSeconds) * 1000);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
};

const getApiKey = (): string => {
  const apiKey = new URLSearchParams(window.location.search).get("api_key");
  if (!apiKey) {
    throw new Error("api_key query parameter is required");
  }
  return apiKey;
};

export const fetchWeather = async (
  lat: number,
  lon: number,
): Promise<WeatherInfo> => {
  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly&appid=${getApiKey()}&units=metric`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`OpenWeather API request failed: ${res.status}`);
  }

  const data: OpenWeatherOneCallResponse = await res.json();

  return {
    sunrise: formatLocalTime(data.current.sunrise, data.timezone_offset),
    sunset: formatLocalTime(data.current.sunset, data.timezone_offset),
    curr_weather: data.current.weather[0].id,
    temperature: data.daily[0].temp,
  };
};
