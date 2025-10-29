import { useState, useEffect } from "react";

const geocodeAPI = "https://geocoding-api.open-meteo.com/v1/search?name=";
const weatherAPI = "https://api.open-meteo.com/v1/forecast";

export function useWeather(location) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!location) {
      setWeather(null);
      setForecast([]);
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

        // Fetch current weather + daily forecast for next 5 days
        const url = `${weatherAPI}?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=5`;
        const response = await fetch(url);
        const data = await response.json();

        setWeather({
          city,
          ...data.current_weather,
        });

        // Daily forecast array, merge max temp, min temp, and weather codes
        const daily =
          (data.daily?.time || []).map((date, index) => ({
            date,
            maxTemp: data.daily.temperature_2m_max[index],
            minTemp: data.daily.temperature_2m_min[index],
            weatherCode: data.daily.weathercode[index],
          })) || [];

        setForecast(daily);
      } catch (err) {
        setError(err.message || "Failed to fetch weather");
        setWeather(null);
        setForecast([]);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [location]);

  return { weather, forecast, loading, error };
}
