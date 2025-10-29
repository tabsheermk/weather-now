import React, { useState, useRef } from "react";

export default function SearchBar({ onCitySelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1); // For keyboard navigation
  const [loading, setLoading] = useState(false);

  const debounceTimeout = useRef(null);

  async function fetchCities(searchTerm) {
    if (!searchTerm) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          searchTerm
        )}&count=5`
      );
      const data = await response.json();
      setSuggestions(data.results || []);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }

  // Debounced input change handler
  function handleChange(e) {
    const val = e.target.value;
    setQuery(val);
    setActiveIndex(-1);

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      fetchCities(val);
    }, 300);
  }

  function handleSelect(city) {
    setQuery(city.name);
    setSuggestions([]);
    onCitySelect(city.name);
  }

  function handleKeyDown(e) {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      // Down arrow moves selection down
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      // Up arrow moves selection up
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      // Enter selects the currently active suggestion
      e.preventDefault(); // Prevent form submissions
      if (activeIndex >= 0) {
        handleSelect(suggestions[activeIndex]);
      } else if (query.trim()) {
        onCitySelect(query); // Handle search if no suggestion selected
        setSuggestions([]);
      }
    } else if (e.key === "Escape") {
      // Escape clears suggestions
      setSuggestions([]);
      setActiveIndex(-1);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto relative">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Search for a city"
        className="w-full px-4 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-400"
        autoComplete="off"
        aria-activedescendant={
          activeIndex >= 0 ? `city-option-${activeIndex}` : undefined
        }
        aria-controls="city-listbox"
        aria-expanded={suggestions.length > 0}
        role="combobox"
      />

      {loading && (
        <div className="absolute right-3 top-3 text-gray-500 animate-pulse">
          Loading...
        </div>
      )}

      {suggestions.length > 0 && (
        <ul
          id="city-listbox"
          role="listbox"
          className="absolute bg-white border border-gray-300 w-full mt-1 rounded shadow z-10 max-h-60 overflow-y-auto"
        >
          {suggestions.map((city, index) => (
            <li
              key={city.id || city.name}
              id={`city-option-${index}`}
              role="option"
              aria-selected={activeIndex === index}
              className={`cursor-pointer px-4 py-2 ${
                activeIndex === index
                  ? "bg-blue-600 text-white"
                  : "hover:bg-blue-100"
              }`}
              onMouseDown={() => handleSelect(city)} // Use onMouseDown for immediate select before blur
            >
              {city.name}, {city.country || city.admin1 || ""}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
