import { useState, useEffect } from "react";

const geocodeAPI = "https://geocoding-api.open-meteo.com/v1/search?name=";
const weatherAPI = "https://api.open-meteo.com/v1/forecast";

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

export function useWeather(location) {
  // location: can be string (city) or object { latitude, longitude }
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!location) {
      setWeather(null);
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
          // Geocode city name to coordinates
          const response = await fetch(
            `${geocodeAPI}${encodeURIComponent(city)}`
          );
          const data = await response.json();
          if (!data.results || data.results.length === 0) {
            throw new Error("City not found");
          }
          latitude = data.results[0].latitude;
          longitude = data.results[0].longitude;
        } else if (
          typeof location === "object" &&
          location.latitude &&
          location.longitude
        ) {
          latitude = location.latitude;
          longitude = location.longitude;
          city = "Your Location"; // placeholder, or you can reverse geocode
        } else {
          throw new Error("Invalid location");
        }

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
  }, [location]);

  return { weather, loading, error };
}
