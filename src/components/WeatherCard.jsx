import { getWeatherIcon } from "../utils/weatherIcons";

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

export default function WeatherCard({ weather, loading, error, units }) {
  if (loading) {
    return (
      <div className="max-w-md mx-auto py-8 text-center text-gray-500 animate-pulse">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto py-8 text-center text-red-600">
        {error}
      </div>
    );
  }

  if (!weather) return null;

  const temp =
    units === "C" ? weather.temperature : toFahrenheit(weather.temperature);
  const icon = getWeatherIcon(weather.weathercode);

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6 mt-6 text-center">
      <h2 className="text-2xl font-semibold mb-2">{weather.city}</h2>
      <div className="text-9xl mb-2">{icon}</div>
      <div className="text-6xl font-bold mb-2">
        {temp}°{units}
      </div>
      <div className="text-gray-700 mb-1">
        Wind Speed: {weather.windspeed} km/h
      </div>
      <div className="text-gray-700 mb-1">
        Wind Direction: {weather.winddirection}°
      </div>
      <div className="text-gray-700">Weather Code: {weather.weathercode}</div>
    </div>
  );
}
