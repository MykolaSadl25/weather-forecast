import { useContext } from "react";
import { WeatherContext } from "../../context/WeatherContext";
import { nanoid } from "nanoid";

import CityWeatherItem from "../CityWeatherItem/CityWeatherItem";
import style from "../CityWeatherList/CityWeatherList.module.css"


function CityWeatherList() {
  const { weatherData } = useContext(WeatherContext);
  
  return (
    <>
    <ul className={style.list}>
      {weatherData.map((data) => {
        return <CityWeatherItem key={nanoid(6)} data={data} />;
      })}
    </ul>
    </>
  );
}
export default CityWeatherList;
