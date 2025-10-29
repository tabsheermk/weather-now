import { getWeatherIcon } from "../utils/weatherIcons";

export default function ForecastList({ forecast, units, loading }) {
  function formatDate(dateStr) {
    const options = { weekday: "short", day: "numeric", month: "short" };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  }

  function toFahrenheit(c) {
    return Math.round((c * 9) / 5 + 32);
  }

  if (loading) {
    // Render 5 skeleton placeholders
    return (
      <div className="max-w-xl mx-auto mt-6 grid grid-cols-5 gap-4 bg-white p-4 rounded shadow">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse flex flex-col items-center space-y-3"
          >
            <div className="h-5 bg-gray-300 rounded w-16"></div> {/* Date */}
            <div className="h-16 w-16 bg-gray-300 rounded-full"></div>{" "}
            {/* Icon */}
            <div className="h-6 bg-gray-300 rounded w-20"></div> {/* Temp */}
          </div>
        ))}
      </div>
    );
  }

  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="max-w-xl mx-auto mt-6 grid grid-cols-5 gap-4 text-center bg-white p-4 rounded shadow">
      {forecast.map(({ date, maxTemp, minTemp, weatherCode }, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="font-semibold mb-1">{formatDate(date)}</div>
          <div className="text-4xl">{getWeatherIcon(weatherCode)}</div>
          <div className="mt-1 text-gray-700">
            <span className="font-bold">
              {units === "C" ? Math.round(maxTemp) : toFahrenheit(maxTemp)}°
            </span>{" "}
            / {units === "C" ? Math.round(minTemp) : toFahrenheit(minTemp)}°
          </div>
        </div>
      ))}
    </div>
  );
}
