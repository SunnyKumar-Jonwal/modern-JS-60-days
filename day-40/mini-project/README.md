# Mini-Project: Weather App

**Environment:** Browser (needs internet access)

## Overview

Search a city, see its current weather. Uses the free
[Open-Meteo](https://open-meteo.com/) API — no API key or signup required.

Two requests, chained:
1. **Geocoding** — turn a city name into coordinates:
   `https://geocoding-api.open-meteo.com/v1/search?name=CITYNAME&count=1`
   → `data.results[0]` has `latitude`, `longitude`, `name`, `country`.
2. **Forecast** — fetch current weather for those coordinates:
   `https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m,weather_code,wind_speed_10m`
   → `data.current` has `temperature_2m` (°C), `weather_code` (a WMO code —
   see below), `wind_speed_10m` (km/h).

A `WEATHER_CODES` lookup table (mapping the numeric `weather_code` to a
human description like `'Clear sky'` or `'Rain'`) is already provided in the
starter — you don't need to build it yourself.

## Requirements

Implement in [`starter/app.js`](starter/app.js):

1. **Search form** — submitting the provided form (city name input) kicks
   off the lookup; prevent the default page reload.
2. **Loading state** — show `'Loading...'` while both requests are in
   flight; clear it once done (success or error).
3. **Geocode, then fetch weather** — `await` the geocoding request first,
   then use its coordinates to `await` the forecast request. If the city
   isn't found (`data.results` is empty/missing), treat that as an error
   too, not a crash.
4. **Render the result** — show the city name, country, temperature (°C),
   weather description (via `WEATHER_CODES`), and wind speed (km/h) in the
   provided `<div id="result">`.
5. **Error state** — a bad city name, a network failure, or a non-OK HTTP
   response should all show a friendly message in `<p id="status">`, not an
   unhandled crash — and should never leave stale results from a previous
   successful search on screen underneath the error.
6. **Disable while busy** — disable the search button while a lookup is in
   flight, re-enabled in a `finally` block either way.

### Manual test cases

- Search `"London"` → should succeed and show real weather data.
- Search `"asdfqwerty123"` (not a real place) → should show a friendly
  "not found" error, not a crash.
- Search twice in a row → the second search's result should fully replace
  the first, with no leftover stale data or stuck loading text.

## Stretch Goal

Remember the **last 3 successfully searched cities** (name only) in
`localStorage` (Day 27 pattern), rendered as clickable buttons that re-run
the search for that city. Keep the list deduplicated and capped at 3, most
recent first.

## Running it

Open `starter/index.html` in a browser as you build it, and
`solution/index.html` for the reference implementation.
