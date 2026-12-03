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
  51: "Light drizle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  80: "Rain showers",
  95: "Thunderstorm",
};

async function fetchWeather(city) {
  statusMsg.classList.add("hidden");

  try {
    const geoRes = await fetch(
      `https://open-meteo.com{encodeURIComponent(city)}&count=1&language=en&format=json`,
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another search.");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherRes = await fetch(
      `https://open-meteo.com{latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`,
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    // 3. Update the UI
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
