export function getBackgroundClass(code) {
  if ([0].includes(code))
    // Clear sky
    return "bg-gradient-to-br from-[#fceabb] via-[#f8b500] to-[#f2921b] text-gray-900";
  if ([1, 2, 3].includes(code))
    // Partly cloudy
    return "bg-gradient-to-br from-[#cfd9df] via-[#e2ebf0] to-[#fefefe] text-gray-800";
  if ([45, 48].includes(code))
    // Fog
    return "bg-gradient-to-br from-[#a0a0a0] via-[#c0c0c0] to-[#dcdcdc] text-gray-700";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    // Rain
    return "bg-gradient-to-tr from-[#627d98] via-[#46627f] to-[#2b415a] text-gray-800";
  if ([71, 73, 75].includes(code))
    // Snow
    return "bg-gradient-to-br from-[#e0eafc] via-[#cfdbf0] to-[#e5eaf0] text-gray-700";
  if ([95, 96, 99].includes(code))
    // Thunderstorm
    return "bg-gradient-to-r from-[#2c3e50] via-[#4ca1af] to-[#2c3e50] text-gray-700";
  // Default soft dusk
  return "bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#6b46c1] text-gray-700";
}
