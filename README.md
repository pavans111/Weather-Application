# Weather Application

A responsive weather application built using React and Material UI that retrieves real-time weather information using the OpenWeatherMap Current Weather API.

**Student:** S. Pavan  
**Domain:** Frontend Development  
**Live Link:** https://weather-application-ebon-alpha.vercel.app

## 1. Overview

The Weather Application allows users to search for different cities and view their current weather conditions. It displays temperature, minimum and maximum temperatures, humidity, weather description and wind speed.

The application provides temperature unit conversion, weather-based visual indicators and error handling for invalid city searches and API failures.

## 2. Tech Stack

- React 18
- Vite
- JavaScript
- Material UI (MUI)
- Emotion
- OpenWeatherMap Current Weather API
- CSS

## 3. Features

- Search weather information by city name.
- Validate city search input.
- Display current temperature, minimum and maximum temperatures.
- Display humidity, weather description and wind speed.
- Show weather-based icons and visual indicators.
- Highlight temperatures above 30°C and below 10°C.
- Display a special snowy condition for temperatures at or below 0°C.
- Switch between Celsius and Fahrenheit.
- Display loading and error states.
- Show the last-updated timestamp after successful searches.
- Load default weather information when the application starts.

## 4. Project Structure

```text
weather-application/
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── WeatherApp.jsx
    ├── components/
    │   ├── SearchBox.jsx
    │   ├── InfoBox.jsx
    │   └── ButtonTest.jsx
    └── services/
        └── weatherApi.js
```

## 5. Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- OpenWeatherMap API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/pavans111/Weather-Application.git
```

2. Open the project folder:

```bash
cd Weather-Application
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root.

5. Add your OpenWeatherMap API key:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

6. Start the development server:

```bash
npm run dev
```

7. Open the local URL displayed in the terminal.

## 6. Environment Variables

| Variable | Description |
|---|---|
| VITE_OPENWEATHER_API_KEY | API key used to access OpenWeatherMap Current Weather Data |

**Security:** The actual `.env` file is excluded from GitHub. Only `.env.example` containing the placeholder is included in the repository.

## 7. API Reference

**Provider:** OpenWeatherMap

**API:** Current Weather Data API

**Endpoint:**

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves current weather information based on the searched city.

## 8. Build

To create a production build, run:

```bash
npm run build
```

The production files are generated in the `dist` directory.

## 9. Screenshots

Screenshots of the application will be added here after preparing the final project documentation.

## 10. Known Limitations

- The application requires an active internet connection.
- A valid OpenWeatherMap API key is required to retrieve weather information.
- Weather information is limited to the OpenWeatherMap Current Weather API.

---

**Developed as part of the SapphireIQ Frontend Internship.**