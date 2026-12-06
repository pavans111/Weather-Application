import React from 'react';
import { useEffect, useState } from "react";
import {
  Alert,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import SearchBox from "./components/SearchBox.jsx";
import InfoBox from "./components/InfoBox.jsx";
import { getWeatherInfo } from "./services/weatherApi.js";

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [fahrenheit, setFahrenheit] = useState(false);

  async function updateInfo(city) {
    setLoading(true);
    setError("");

    try {
      const weatherInfo = await getWeatherInfo(city);
      setWeather(weatherInfo);
      setLastUpdated(new Date().toLocaleString());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    updateInfo("London");
  }, []);

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 7 } }}>
      <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, border: "1px solid #e3e9f2", borderRadius: 3 }}>
        <Stack spacing={3}>
          <div>
            <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={1.2}>
              WEATHER APPLICATION
            </Typography>
            <Typography variant="h4" fontWeight={700} sx={{ mt: 0.5 }}>
              Weather Search
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Check the current weather for a city.
            </Typography>
          </div>

          <SearchBox onSearch={updateInfo} loading={loading} />

          {error && <Alert severity="error">{error}</Alert>}

          {loading && (
            <Stack alignItems="center" py={2}>
              <CircularProgress />
            </Stack>
          )}

          {!loading && weather && (
            <>
              <InfoBox weather={weather} fahrenheit={fahrenheit} onUnitChange={setFahrenheit} />
              {lastUpdated && (
                <Typography variant="caption" color="text.secondary">
                  Last Updated: {lastUpdated}
                </Typography>
              )}
            </>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}
