export function getWeatherIcon(code) {
  if ([0].includes(code)) return "☀️"; // Clear sky
  if ([1, 2, 3].includes(code)) return "⛅"; // Mainly clear, partly cloudy
  if ([45, 48].includes(code)) return "🌫️"; // Fog
  if ([51, 53, 55].includes(code)) return "🌦️"; // Drizzle
  if ([61, 63, 65].includes(code)) return "🌧️"; // Rain
  if ([71, 73, 75].includes(code)) return "🌨️"; // Snow
  if ([80, 81, 82].includes(code)) return "🌧️"; // Rain showers
  if ([95, 96, 99].includes(code)) return "⛈️"; // Thunderstorm
  return "❓";
}
