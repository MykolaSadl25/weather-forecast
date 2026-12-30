// прогноз на 8 днів
import sunIcon from "../../assets/images/sunny.png";
import rainyIcon from "../../assets/images/rain+sun.png";
import cloudyIcon from "../../assets/images/full-clouds.png";
import snowIcon from "../../assets/images/snowy.png";
import style from "../WeekForecast/WeekForecast.module.css";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { WeatherContext } from "../../context/WeatherContext";

function WeekForecast() {
  const { weekData } = useContext(WeatherContext);
  const filteredWeekData = weekData.filter(
    (item) => item.dt_txt.slice(11, 16) === "12:00",
  );
  console.log(filteredWeekData);
  

  return (
    <div className={style.box}>
      <h2 className={style.title}>5-day forecast</h2>
      <ul className={style.list}>
        {filteredWeekData.map(({ dt_txt, main, weather }) => {
          let src = null;

          switch (weather[0].main) {
            case "Clouds":
              src = cloudyIcon;
              break;
            case "Rain":
              src = rainyIcon;
              break;
            case "Clear":
              src = sunIcon;
              break;
            case "Snow":
              src = snowIcon;
              break;
            default:
              break;
          }
          const date = new Date(dt_txt);

          const formattedDate = date.toLocaleDateString("en-GB", {
            weekday: "short",
            month: "short",
            day: "numeric",
          });
          return (
            <li key={nanoid(6)} className={style.item}>
              <h2 className={style.date}>{formattedDate}</h2>
              <div className={style.wrap}>
                <img className={style.img} src={src} alt={weather[0].main} />
                <p className={style.temp}>
                  {`${Math.floor(main.temp_max)}/ ${Math.floor(main.temp_min)}`}{" "}
                  &#176;C
                </p>
              </div>
              <p className={style.weather}>{weather[0].main}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default WeekForecast;
