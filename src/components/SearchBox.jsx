import React, { useState } from 'react';
import { Button, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBox({ onSearch, loading }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError("Please enter a city name.");
      return;
    }

    if (trimmedCity.length < 2) {
      setError("Enter at least 2 characters.");
      return;
    }

    setError("");
    onSearch(trimmedCity);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <TextField
          fullWidth
          label="Enter city"
          placeholder="e.g. London"
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            if (error) setError("");
          }}
          error={Boolean(error)}
          helperText={error || "Search for a city to see its current weather."}
        />
        <Button
          type="submit"
          variant="contained"
          startIcon={<SearchIcon />}
          disabled={loading}
          sx={{ minWidth: { sm: 130 }, minHeight: 56 }}
        >
          Search
        </Button>
      </Stack>
    </form>
  );
}
