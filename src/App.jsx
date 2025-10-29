import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";

export default function App() {
  const [selectedCity, setSelectedCity] = useState("");
  const { weather, loading, error } = useWeather(selectedCity);

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-4">
      <h1 className="text-center text-3xl font-bold mb-8">Weather App</h1>
      <SearchBar onCitySelect={setSelectedCity} />
      <WeatherCard weather={weather} loading={loading} error={error} />
    </div>
  );
}
