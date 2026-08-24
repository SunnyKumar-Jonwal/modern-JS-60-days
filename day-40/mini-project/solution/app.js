// Weather App — Solution
// Open index.html in a browser (needs internet access).

const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail',
};

const STORAGE_KEY = 'day40RecentCities';

const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const statusEl = document.getElementById('status');
const result = document.getElementById('result');
const recent = document.getElementById('recent');

let isLoading = false;

function getRecentCities() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveRecentCity(name) {
  const existing = getRecentCities().filter((city) => city.toLowerCase() !== name.toLowerCase());
  const updated = [name, ...existing].slice(0, 3);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  renderRecentCities();
}

function renderRecentCities() {
  recent.innerHTML = '';
  getRecentCities().forEach((city) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = city;
    button.addEventListener('click', () => {
      cityInput.value = city;
      searchWeather(city);
    });
    recent.appendChild(button);
  });
}

async function searchWeather(cityName) {
  if (isLoading) return;
  isLoading = true;
  searchBtn.disabled = true;
  statusEl.textContent = 'Loading...';
  result.innerHTML = '';

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`,
    );
    if (!geoResponse.ok) {
      throw new Error(`HTTP ${geoResponse.status}`);
    }
    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${cityName}" not found`);
    }
    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`,
    );
    if (!weatherResponse.ok) {
      throw new Error(`HTTP ${weatherResponse.status}`);
    }
    const weatherData = await weatherResponse.json();
    const { temperature_2m: temp, weather_code: code, wind_speed_10m: wind } = weatherData.current;

    result.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p>${WEATHER_CODES[code] || 'Unknown conditions'}</p>
      <p>Temperature: ${temp}°C</p>
      <p>Wind: ${wind} km/h</p>
    `;
    statusEl.textContent = '';
    saveRecentCity(name);
  } catch (error) {
    statusEl.textContent = `Error: ${error.message}`;
    result.innerHTML = '';
  } finally {
    isLoading = false;
    searchBtn.disabled = false;
  }
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const cityName = cityInput.value.trim();
  if (cityName) {
    searchWeather(cityName);
  }
});

renderRecentCities();
