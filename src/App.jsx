import "./App.css";

import { useContext } from "react";
import { WeatherContext } from "./context/WeatherContext";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import Loader from "./components/Loader/Loader";
import WeatherSection from "./components/WeatherSection/WeatherSection";
import CityWeatherList from "./components/CityWeatherList/CityWeatherList";
import NewsSection from './components/NewsSection/NewsSection';

function App() {
  const { isLoading } = useContext(WeatherContext);
  return (
    <>
      <Header/>
      <Hero>
        <SearchBar/>
      </Hero>
      <WeatherSection>
        {isLoading && <Loader/>}
        <CityWeatherList/>
      </WeatherSection>
      <NewsSection/>
    </>
  );
}
export default App;
