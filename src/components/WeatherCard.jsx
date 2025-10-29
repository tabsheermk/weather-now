import { getWeatherIcon } from "../utils/weatherIcons";

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

export default function WeatherCard({ weather, loading, error, units }) {
  if (loading) {
    return (
      <div className="max-w-md mx-auto py-8 px-6 bg-white rounded shadow animate-pulse">
        <div className="h-10 bg-gray-300 rounded mb-6 w-3/4 mx-auto"></div>
        <div className="h-24 bg-gray-300 rounded mb-4 mx-auto w-1/2"></div>
        <div className="flex justify-around">
          <div className="h-6 w-20 bg-gray-300 rounded"></div>
          <div className="h-6 w-20 bg-gray-300 rounded"></div>
          <div className="h-6 w-20 bg-gray-300 rounded"></div>
        </div>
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
