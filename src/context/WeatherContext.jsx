import { createContext, useEffect, useState } from "react";

export const WeatherContext = createContext();

export function WeatherProvider({ children }) {
  const [weatherData, setWeatherData] = useState(() => {
    const savedCities = localStorage.getItem("weatherData");
    if (savedCities) {
      return JSON.parse(savedCities);
    }
    return [];
  });
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchWeather = async (city) => {
    if (!city.trim()) {
      alert("Enter the name of the city");
      return;
    }
    setIsLoading(true);
    setError(null);
    setQuery(city);
    const API_KEY = "724ab283c9b9ddd242536929e18861f6";
    try {
      const geoParams = new URLSearchParams({
        q: city,
        appid: "724ab283c9b9ddd242536929e18861f6",
        limit: 1,
      });
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?${geoParams}`,
      );
      if (!res.ok) {
        throw new Error("An error occured when fetching weather data");
      }
      const cityData = await res.json();
      if (!cityData.length) {
        alert("Enter correct name of the city");
        throw new Error("City not found");
      }
      const lon = cityData[0].lon;
      const lat = cityData[0].lat;

      const weatherParams = new URLSearchParams({
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      });

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?${weatherParams}`,
      );

      if (!weatherRes.ok) {
        throw new Error("Failed to fetch weather data");
      }
      const currentWeather = await weatherRes.json();
      setWeatherData((prev) => [...prev, currentWeather]);

      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const reloadWeather = async (id, weatherData) => {
    setIsLoading(true);
    setError(null);
    const API_KEY = "724ab283c9b9ddd242536929e18861f6";
    try {
      const lon = weatherData.coord.lon;
      const lat = weatherData.coord.lat;

      const weatherParams = new URLSearchParams({
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      });

      const updatedRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?${weatherParams}`,
      );
      if (!updatedRes.ok) {
        throw new Error("Failed to fetch weather data");
      }
      const res = await updatedRes.json();

      setWeatherData((prev) =>
        prev.map((city) => {
          if (city.id === id) {
            return res;
          } else {
            return city;
          }
        }),
      );
      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id) => {
    const filteredWeather = weatherData.filter((item) => item.id !== id);
    setWeatherData(filteredWeather);
  };

  useEffect(() => {
    localStorage.setItem("weatherData", JSON.stringify(weatherData));
  }, [weatherData]);

  return (
    <WeatherContext.Provider
      value={{
        searchWeather,
        weatherData,
        setWeatherData,
        query,
        setQuery,
        isLoading,
        setIsLoading,
        error,
        setError,
        handleDelete,
        reloadWeather,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
