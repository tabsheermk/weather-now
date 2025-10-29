import { useState, useEffect } from "react";

const geocodeAPI = "https://geocoding-api.open-meteo.com/v1/search?name=";
const weatherAPI = "https://api.open-meteo.com/v1/forecast";

export function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) {
      setWeather(null);
      setError("");
      return;
    }

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        // Get coordinates from city name
        const response = await fetch(
          `${geocodeAPI}${encodeURIComponent(city)}`
        );
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
          throw new Error("City not found");
        }

        const { latitude, longitude } = data.results[0];

        // Fetch current weather
        const weatherResponse = await fetch(
          `${weatherAPI}?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
        );
        const weatherData = await weatherResponse.json();

        setWeather({
          city,
          ...weatherData.current_weather,
        });
      } catch (err) {
        setError(err.message || "Failed to fetch weather");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return { weather, loading, error };
}
