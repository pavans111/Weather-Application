# Weather Application

A responsive weather application built using React and Material UI that provides real-time weather information for cities around the world using the OpenWeatherMap Current Weather API.

## Student Details

- **Student Name:** S. Pavan
- **Domain:** Frontend Development
- **Project:** Weather Application

## Live Demo

https://weather-application-ebon-alpha.vercel.app

## Overview

The Weather Application allows users to search for any city and view its current weather conditions. It displays temperature, minimum and maximum temperature, humidity, weather description, and wind speed.

The application also provides Celsius and Fahrenheit conversion, weather-based temperature styling, loading indicators, input validation, and error handling.

## Technologies Used

- React 18
- Vite
- JavaScript
- Material UI (MUI)
- Emotion
- Material UI Icons
- OpenWeatherMap Current Weather API
- ESLint

## Features

- Search weather information by city name.
- Display current temperature.
- Show minimum and maximum temperatures.
- Display humidity and wind speed.
- Show weather conditions and descriptions.
- Switch between Celsius and Fahrenheit.
- Temperature-based visual styling.
- Weather-specific icons.
- Loading indicator while fetching data.
- Error handling for invalid cities and API failures.
- Display the last updated time.
- Responsive user interface.

## Project Structure

```text
weather-application/
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── src/
    ├── App.jsx
    ├── components/
    │   ├── ButtonTest.jsx
    │   ├── InfoBox.jsx
    │   └── SearchBox.jsx
    ├── main.jsx
    ├── services/
    │   └── weatherApi.js
    └── WeatherApp.jsx
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- OpenWeatherMap API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/pavans111/Weather-Application.git
   ```

2. Navigate to the project folder:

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

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_OPENWEATHER_API_KEY` | OpenWeatherMap API key |

**Note:** The `.env` file is excluded from GitHub using `.gitignore`. Never upload your actual API key to a public repository.

## API Used

**OpenWeatherMap Current Weather API**

Endpoint:

`https://api.openweathermap.org/data/2.5/weather`

The API provides current weather information based on the searched city.

Official documentation: https://openweathermap.org/current

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality using ESLint |

## Testing

The application was tested for:

- Searching different cities.
- Empty and invalid city inputs.
- Displaying temperature and weather details.
- Celsius and Fahrenheit conversion.
- Temperature-based styling.
- Loading and error states.
- Last-updated timestamp.
- Live deployment functionality.

## Deployment

The application is deployed using **Vercel**.

Live URL: https://weather-application-ebon-alpha.vercel.app

## Limitations

- An internet connection is required to retrieve weather information.
- Weather data depends on the availability and accuracy of the OpenWeatherMap API.
- An active and valid API key is required.

## Conclusion

The Weather Application demonstrates the use of React, Material UI, API integration, state management, and responsive frontend development to provide a simple and user-friendly weather experience.