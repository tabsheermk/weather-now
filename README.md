# React Weather App

A weather application built with React, Vite, and Tailwind CSS that fetches weather data dynamically from the Open-Meteo API. Features include city search with autocomplete and keyboard navigation, current location weather, 5-day forecast, temperature unit toggle, sunrise/sunset times, and dynamic backgrounds based on weather conditions.

---

## Features

- Dynamic city search with API-based autocomplete and keyboard navigation
- Current weather for searched or current location
- 5-day weather forecast with max/min temperatures and weather icons
- Temperature unit toggle (Celsius/Fahrenheit)
- Sunrise and sunset times display
- Dynamic background gradients based on weather condition
- Loading skeletons for smoother fetch experience
- Error handling with clear messages

---

## Getting Started Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or higher recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**

```
git clone https://github.com/tabsheermk/weather-now.git
cd weather-now
```

2. **Install dependencies**

```
npm install
```

### Running the App

```
npm run dev
```

- This will start Vite's development server.
- Open your browser at the URL provided (`http://localhost:5173` by default).
- Use the search bar to find cities or use the "Use My Location" button to fetch weather based on your location.

---

## Project Structure

- `src/components` - React components like `SearchBar`, `WeatherCard`, and `ForecastList`
- `src/hooks/useWeather.js` - Custom hook for fetching weather and forecast data
- `src/utils` - Utilities for weather icons and background classes
- `src/App.jsx` - Main application component
- `src/index.css` - Tailwind CSS import and custom styles

---

## API Reference

Uses [Open-Meteo](https://open-meteo.com/) for:

- Geocoding (city name to latitude/longitude)
- Current weather, 5-day forecast, sunrise/sunset times

No API key required.

---

## Notes

- Make sure your browser supports Geolocation API for current location features.
- The app is styled with Tailwind CSS using JIT mode for fast builds and responsive design.
- For production builds, run:

```
npm run build
```
