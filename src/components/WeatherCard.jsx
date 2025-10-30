import { getWeatherIcon } from "../utils/weatherIcons";

function formatTime(dateTimeStr) {
  if (!dateTimeStr) return "-";
  const date = new Date(dateTimeStr);
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

export default function WeatherCard({
  weather,
  loading,
  error,
  units,
  sunTimes,
  lastUpdated,
}) {
  if (loading) {
    return (
      <div className="max-w-md mx-auto py-8 px-6 bg-white rounded shadow animate-pulse">
        <div className="h-10 bg-gray-300 rounded mb-6 w-3/4 mx-auto"></div>
        <div className="h-36 bg-gray-300 rounded mb-4 mx-auto w-1/2"></div>
        <div className="h-20 bg-gray-300 rounded mb-4 mx-auto w-1/3"></div>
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

      {sunTimes && (
        <div className="mt-4 text-gray-600 text-sm">
          <div>Sunrise: {formatTime(sunTimes.sunrise)}</div>
          <div>Sunset: {formatTime(sunTimes.sunset)}</div>
        </div>
      )}

      {lastUpdated && (
        <div className="mt-3 text-gray-500 text-xs italic">
          Last updated:{" "}
          {lastUpdated.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      )}
    </div>
  );
}
