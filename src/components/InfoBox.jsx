import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  FormControlLabel,
  Stack,
  Switch,
  Typography
} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import CloudIcon from "@mui/icons-material/Cloud";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";

function getWeatherAppearance(weather) {
  if (weather.temp <= 0) {
    return {
      icon: <AcUnitIcon sx={{ fontSize: 76 }} />,
      background: "linear-gradient(135deg, #dceeff, #f4f9ff)"
    };
  }

  if (weather.condition.toLowerCase().includes("thunder")) {
    return {
      icon: <ThunderstormIcon sx={{ fontSize: 76 }} />,
      background: "linear-gradient(135deg, #d9dce9, #f2f3f8)"
    };
  }

  if (weather.condition.toLowerCase().includes("cloud")) {
    return {
      icon: <CloudIcon sx={{ fontSize: 76 }} />,
      background: "linear-gradient(135deg, #e2eaf3, #f7f9fc)"
    };
  }

  return {
    icon: <WbSunnyIcon sx={{ fontSize: 76 }} />,
    background: "linear-gradient(135deg, #fff0c7, #fffaf0)"
  };
}

export default function InfoBox({ weather, fahrenheit, onUnitChange }) {
  const appearance = getWeatherAppearance(weather);
  const displayedTemp = fahrenheit ? (weather.temp * 9) / 5 + 32 : weather.temp;
  const displayedMin = fahrenheit ? (weather.tempMin * 9) / 5 + 32 : weather.tempMin;
  const displayedMax = fahrenheit ? (weather.tempMax * 9) / 5 + 32 : weather.tempMax;
  const unit = fahrenheit ? "°F" : "°C";

  let temperatureColor = "text.primary";
  if (weather.temp > 30) temperatureColor = "error.main";
  if (weather.temp < 10) temperatureColor = "info.main";

  return (
    <Card elevation={0} sx={{ border: "1px solid #e3e9f2", overflow: "hidden" }}>
      <CardMedia
        component="div"
        sx={{
          minHeight: 170,
          background: appearance.background,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#3157d5"
        }}
      >
        {appearance.icon}
      </CardMedia>

      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
          <div>
            <Typography variant="h5" fontWeight={700}>
              {weather.city}, {weather.country}
            </Typography>
            <Typography color="text.secondary" sx={{ textTransform: "capitalize" }}>
              {weather.description}
            </Typography>
          </div>
          <FormControlLabel
            control={
              <Switch
                checked={fahrenheit}
                onChange={(event) => onUnitChange(event.target.checked)}
              />
            }
            label={fahrenheit ? "Fahrenheit" : "Celsius"}
          />
        </Stack>

        <Typography variant="h2" fontWeight={700} sx={{ color: temperatureColor, my: 2 }}>
          {Math.round(displayedTemp)}{unit}
        </Typography>

        <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
          <Typography color="text.secondary">Min: {Math.round(displayedMin)}{unit}</Typography>
          <Typography color="text.secondary">Max: {Math.round(displayedMax)}{unit}</Typography>
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ mt: 3 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <WaterDropIcon color="primary" />
            <Typography>Humidity: {weather.humidity}%</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <AirIcon color="primary" />
            <Typography>Wind: {weather.windSpeed} m/s</Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
