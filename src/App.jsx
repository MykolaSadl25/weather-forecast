import "./App.css";

import { useContext, useState } from "react";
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
import Model from "./components/Modal/Model";

function App() {

   const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const handleRegister = (userData) => setUser(userData);

  const { isLoading, isClicked,isWeekly } = useContext(WeatherContext);
  return (
    <>
      <Header onOpenModal={openModal} user={user}/>
      <Hero>
        <SearchBar/>
      </Hero>
      {isModalOpen && <Model onClose={closeModal} onRegister={handleRegister} />}
      <WeatherSection>
        {isLoading && <Loader/>}
        <CityWeatherList/>
      </WeatherSection>
      {isClicked && (
        <MoreInfo>
          {isWeekly && <WeekForecast />}
        </MoreInfo>
      )}
      <NewsSection/>
    </>
  );
}
export default App;