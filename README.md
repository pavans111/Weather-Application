# Weather Application

React + Material UI + OpenWeatherMap Current Weather API.

## Setup

1. Install Node.js (18 or later).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Create a file named `.env` in the project root.
5. Add your API key:

   `VITE_OPENWEATHER_API_KEY=your_actual_api_key`

6. Run `npm run dev` and open the local URL shown in the terminal.

The API key is intentionally not included. Do not upload `.env` to GitHub; it is excluded by `.gitignore`.

## Main components

- `src/WeatherApp.jsx` — root component, weather state, default city, loading/error state and last-updated timestamp.
- `src/components/SearchBox.jsx` — controlled city input and validation.
- `src/components/InfoBox.jsx` — weather information card and temperature unit switch.
- `src/components/ButtonTest.jsx` — the three Material UI buttons from Module 1.
- `src/services/weatherApi.js` — OpenWeatherMap request and response parsing.

The application uses the OpenWeatherMap Current Weather Data endpoint only.
