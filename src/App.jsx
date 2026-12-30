import "./App.css";

import { useContext } from "react";
import { WeatherContext } from "./context/WeatherContext";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import Loader from "./components/Loader/Loader";
import WeatherSection from "./components/WeatherSection/WeatherSection";
import CityWeatherList from "./components/CityWeatherList/CityWeatherList";
import MoreInfo from "./components/MoreInfo/MoreInfo";
import WeekForecast from "./components/WeekForecast/WeekForecast";
import NewsSection from './components/NewsSection/NewsSection';

function App() {
  const { isLoading, isClicked } = useContext(WeatherContext);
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
      {isClicked && (
        <MoreInfo>
          <WeekForecast />
        </MoreInfo>
      )}
      <NewsSection/>
    </>
  );
}
export default App;
