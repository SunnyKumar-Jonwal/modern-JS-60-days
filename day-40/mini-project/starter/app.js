// Weather App — Starter
// Open index.html in a browser (needs internet access) as you build this out.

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
  // TODO: load the recent-cities array from localStorage (default [])
  return [];
}

function saveRecentCity(name) {
  // TODO: dedupe (case-insensitive), prepend `name`, cap at 3, save, re-render
}

function renderRecentCities() {
  // TODO: clear #recent, render a button per recent city that re-runs
  // searchWeather(city) when clicked
}

async function searchWeather(cityName) {
  // TODO:
  // - guard against overlapping requests with isLoading
  // - disable searchBtn, show 'Loading...', clear stale #result
  // - await the geocoding fetch (see mini-project README for the URL shape)
  //   - if no results, throw a "not found" Error
  // - await the forecast fetch using the geocoded latitude/longitude
  // - render city name, country, temperature, WEATHER_CODES[code], wind
  //   into #result, clear #status, saveRecentCity(name)
  // - catch: show 'Error: ...' in #status, clear #result
  // - finally: isLoading = false, re-enable searchBtn
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const cityName = cityInput.value.trim();
  if (cityName) {
    searchWeather(cityName);
  }
});

renderRecentCities();
