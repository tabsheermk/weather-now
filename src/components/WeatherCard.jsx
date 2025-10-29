export default function WeatherCard({ weather, loading, error }) {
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

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6 mt-6 text-center">
      <h2 className="text-2xl font-semibold mb-2">{weather.city}</h2>
      <div className="text-6xl font-bold mb-2">{weather.temperature}°C</div>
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
