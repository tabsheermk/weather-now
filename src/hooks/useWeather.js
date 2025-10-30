import { useState, useEffect } from "react";

const geocodeAPI = "https://geocoding-api.open-meteo.com/v1/search?name=";
const weatherAPI = "https://api.open-meteo.com/v1/forecast";

export function useWeather(location) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [sunTimes, setSunTimes] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!location) {
      setWeather(null);
      setForecast([]);
      setSunTimes(null);
      setLastUpdated(null);
      setError("");
      return;
    }

    async function fetchWeather() {
      setLoading(true);
      setError("");
      try {
        let latitude, longitude, city;

        if (typeof location === "string") {
          city = location;
          const response = await fetch(
            `${geocodeAPI}${encodeURIComponent(city)}`
          );
          const data = await response.json();
          if (!data.results || data.results.length === 0) {
            throw new Error("City not found");
          }
          latitude = data.results[0].latitude;
          longitude = data.results[0].longitude;
        } else if (location.latitude && location.longitude) {
          latitude = location.latitude;
          longitude = location.longitude;
          city = "Your Location";
        } else {
          throw new Error("Invalid location");
        }

        // Fetch current weather + daily forecast (includes sunrise, sunset)
        const url = `${weatherAPI}?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset&timezone=auto&forecast_days=5`;
        const response = await fetch(url);
        const data = await response.json();

        setWeather({
          city,
          ...data.current_weather,
        });

        // Set daily forecast
        const daily =
          (data.daily?.time || []).map((date, index) => ({
            date,
            maxTemp: data.daily.temperature_2m_max[index],
            minTemp: data.daily.temperature_2m_min[index],
            weatherCode: data.daily.weathercode[index],
            sunrise: data.daily.sunrise[index],
            sunset: data.daily.sunset[index],
          })) || [];

        setForecast(daily);

        // Set sunrise/sunset for current day if available
        if (daily.length > 0) {
          setSunTimes({ sunrise: daily[0].sunrise, sunset: daily[0].sunset });
        } else {
          setSunTimes(null);
        }

        // Set last updated time
        setLastUpdated(new Date());
      } catch (err) {
        setError(err.message || "Failed to fetch weather");
        setWeather(null);
        setForecast([]);
        setSunTimes(null);
        setLastUpdated(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [location]);

  return { weather, forecast, sunTimes, lastUpdated, loading, error };
}
