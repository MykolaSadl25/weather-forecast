import { createContext, useEffect, useState, useCallback, useMemo } from "react";

export const WeatherContext = createContext();

const API_KEY = "724ab283c9b9ddd242536929e18861f6";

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
  const [isClicked, setIsClicked] = useState(false);
  const [weekData, setWeekData] = useState([]);

  // SEARCH WEATHER
  const searchWeather = useCallback(async (city) => {
    if (!city.trim()) {
      alert("Enter the name of the city");
      return;
    }

    setIsLoading(true);
    setError(null);
    setQuery(city);

    try {
      const geoParams = new URLSearchParams({
        q: city,
        appid: API_KEY,
        limit: 1,
      });

      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?${geoParams}`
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
        `https://api.openweathermap.org/data/2.5/weather?${weatherParams}`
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
  }, []);

  // RELOAD WEATHER
  const reloadWeather = useCallback(async (id, weatherData) => {
    setIsLoading(true);
    setError(null);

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
        `https://api.openweathermap.org/data/2.5/weather?${weatherParams}`
      );

      if (!updatedRes.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const res = await updatedRes.json();

      setWeatherData((prev) =>
        prev.map((city) => {
          if (city.id === id) {
            return res;
          }

          return city;
        })
      );

      setError(null);

    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // DELETE CITY
  const handleDelete = useCallback((id) => {
    setWeatherData((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }, []);

  // SEE MORE
  const handleSeeMore = useCallback(() => {
    setIsClicked((prev) => !prev);
  }, []);

  // WEEKLY FORECAST
  const handleWeeklyForecast = useCallback(async (data) => {
    setIsLoading(true);
    setError(null);

    try {
      const lon = data.coord.lon;
      const lat = data.coord.lat;

      const params = new URLSearchParams({
        lat,
        lon,
        appid: API_KEY,
        units: "metric",
      });

      const weeklyForecast = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?${params}`
      );

      if (!weeklyForecast.ok) {
        throw new Error("An error occured when fetching weekly forecast");
      }

      const res = await weeklyForecast.json();

      setWeekData(res.list);

    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("weatherData", JSON.stringify(weatherData));
  }, [weatherData]);

  // MEMOISED CONTEXT VALUE
  const contextValue = useMemo(() => ({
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
    isClicked,
    handleSeeMore,
    weekData,
    setWeekData,
    handleWeeklyForecast,
  }), [
    searchWeather,
    weatherData,
    query,
    isLoading,
    error,
    handleDelete,
    reloadWeather,
    isClicked,
    handleSeeMore,
    weekData,
    handleWeeklyForecast,
  ]);

  return (
    <WeatherContext.Provider value={contextValue}>
      {children}
    </WeatherContext.Provider>
  );
}
