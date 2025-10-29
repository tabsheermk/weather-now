import { useState } from "react";

const cities = [
  "New York",
  "London",
  "Mumbai",
  "Tokyo",
  "Berlin",
  "Sydney",
  "Delhi",
  "Cape Town",
];

export default function SearchBar({ onCitySelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = cities
        .filter((city) => city.toLowerCase().startsWith(value.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }

  function handleSelect(city) {
    setQuery(city);
    setSuggestions([]);
    onCitySelect(city);
  }

  return (
    <div className="w-full max-w-md mx-auto relative">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search for a city"
        className="w-full px-4 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-400"
      />
      {suggestions.length > 0 && (
        <ul className="absolute bg-white border border-gray-300 w-full mt-1 rounded shadow z-10">
          {suggestions.map((city) => (
            <li
              key={city}
              className="px-4 py-2 cursor-pointer hover:bg-blue-100"
              onClick={() => handleSelect(city)}
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
