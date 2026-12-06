const API_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeatherInfo(city) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  if (!apiKey || apiKey === "PASTE_YOUR_OPENWEATHERMAP_API_KEY_HERE") {
    throw new Error("Add your OpenWeatherMap API key to the .env file.");
  }

  const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const jsonResponse = await response.json();

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Please check the city name and try again.");
      }
      if (response.status === 401) {
        throw new Error("The API key is invalid or has not been activated yet.");
      }
      throw new Error(jsonResponse.message || "Unable to get weather information.");
    }

    return {
      city: jsonResponse.name,
      country: jsonResponse.sys.country,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      description: jsonResponse.weather[0].description,
      condition: jsonResponse.weather[0].main,
      windSpeed: jsonResponse.wind.speed
    };
  } catch (error) {
    console.error("Weather API request failed:", error);
    throw error;
  }
}
