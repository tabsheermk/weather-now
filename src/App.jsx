import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";
import { getBackgroundClass } from "./utils/weatherBackground";
import ForecastList from "./components/ForecastList";

export default function App() {
  const [location, setLocation] = useState(""); // string city or {latitude, longitude}
  const { weather, loading, forecast, error, sunTimes, lastUpdated } =
    useWeather(location);
  const [units, setUnits] = useState("C");

  function toggleUnits() {
    setUnits((prev) => (prev === "C" ? "F" : "C"));
  }

  // Get current location coordinates from browser API
  function handleCurrentLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        alert("Unable to retrieve your location");
      }
    );
  }

  function handleCitySelect(city) {
    setLocation(city);
  }

  const bgClass =
    weather && weather.weathercode !== undefined
      ? getBackgroundClass(weather.weathercode)
      : "bg-blue-50"; // default background

  return (
    <div className={`min-h-screen ${bgClass} py-10 px-4`}>
      <h1 className="text-center text-3xl font-bold mb-8">Weather Now</h1>
      <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-4">
        <SearchBar onCitySelect={handleCitySelect} />
        <button
          onClick={handleCurrentLocation}
          className="flex-shrink-0 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          aria-label="Use current location"
          title="Find weather for your current location"
        >
          📍 Use My Location
        </button>
        <button
          onClick={toggleUnits}
          className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          aria-label="Toggle temperature units"
          title="Switch °C / °F"
        >
          °{units === "C" ? "F" : "C"}
        </button>
      </div>
      <WeatherCard
        weather={weather}
        loading={loading}
        error={error}
        units={units}
        sunTimes={sunTimes}
        lastUpdated={lastUpdated}
      />
      <ForecastList forecast={forecast} units={units} loading={loading} />
    </div>
  );
}
