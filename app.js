const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMsg = document.getElementById("status-msg");
const weatherCard = document.getElementById("weather-card");

const weatherCodes = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Depositing rime fog",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Freezing drizzle",
  57: "Heavy freezing drizzle",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
};

async function fetchWeather(city) {
  statusMsg.classList.add("hidden");

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another search.");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`,
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    document.getElementById("city-name").textContent = `${name}, ${country}`;
    document.getElementById("temp").textContent = Math.round(
      current.temperature_2m,
    );
    document.getElementById("humidity").textContent =
      `${current.relative_humidity_2m}%`;
    document.getElementById("wind").textContent =
      `${current.wind_speed_10m} km/h`;
    document.getElementById("weather-desc").textContent =
      weatherCodes[current.weather_code] || "Moderate conditions";

    weatherCard.classList.remove("hidden");
  } catch (err) {
    weatherCard.classList.add("hidden");
    statusMsg.textContent = err.message;
    statusMsg.classList.remove("hidden");
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

fetchWeather("Jos");
