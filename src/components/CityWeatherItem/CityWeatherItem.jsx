import sunIcon from "../../assets/images/sunny2.png";
import rainyIcon from "../../assets/images/rainy.png";
import cloudyIcon from "../../assets/images/light-clouds.png";
import reloadIcon from "../../assets/images/refresh.png";
import heartIcon from "../../assets/images/heart.png";
import deleteIcon from "../../assets/images/delete-icon.png";
import style from "../CityWeatherItem/CityWeatherItem.module.css";
import horseImage from "../../assets/images/horse.webp";

import { useContext,useState } from "react";
import { WeatherContext } from "../../context/WeatherContext";

function CityWeatherItem({ data }) {
  let src = "";
const [isDeleting, setIsDeleting] = useState(false);
const [particles, setParticles] = useState([]);
  const {handleDelete,reloadWeather,handleSeeMore,isClicked,handleWeeklyForecast}=useContext(WeatherContext)
  const cityTime = new Date(Date.now() + data.timezone * 1000);

  const time = cityTime.toISOString().slice(11, 16);
  const date = new Date(data.dt * 1000);
  const formattedDate = date.toLocaleDateString("en-GB");
  const day = date.toLocaleDateString("en-GB", {
    weekday: "long",
  });

  switch (data.weather[0].main) {
    case "Clouds":
        src = cloudyIcon;
        break;
    case "Rain":
        src = rainyIcon;
        break;
    case "Clear":
        src = sunIcon;
        break;
    default:
        break;
  }
const handleDeleteAnimation = () => {
  if (isDeleting) return;

  setIsDeleting(true);

  const newParticles = Array.from({ length: 24 }, (_, index) => {
    const angle = (index / 24) * Math.PI * 2;
    const distance = 120 + Math.random() * 150;

    return {
      id: index,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      rotation: Math.random() * 720 - 360,
    };
  });

  setParticles(newParticles);

  setTimeout(() => {
    handleDelete(data.id);
  }, 750);
};
  

  return (
    <li className={style.item}>
      {isDeleting && (
        <div className={style.particleContainer}>
          {particles.map((particle) => (
            <img
              key={particle.id}
              src={horseImage}
              alt=""
              className={style.particle}
              style={{
                "--x":` ${particle.x}px`,
                "--y":` ${particle.y}px`,
                "--rotation": `${particle.rotation}deg`,
              }}
            />
          ))}
        </div>
      )}
      <div className={style.box}>
        <p className={style.cityName}>{data.name}</p>
        <p className={style.country}>{data.sys.country}</p>
      </div>
      <h2 className={style.time}>{time}</h2>
      <div className={style.btnBox}>
        <button type="button" className={`${style.btn} ${style.wrapper}`}>Hourly Forecast</button>
        {isClicked && <button type="button" className={`${style.btn} ${style.wrapper}`} onClick={()=>handleWeeklyForecast(data)}>Weekly Forecast</button>}
      </div>
      <div className={style.date}>
        <p className={style.formattedDate}>{formattedDate}</p>
        <p className={style.line}>|</p>
        <p className={style.day}>{day}</p>
      </div>
      <img className={style.img} src={src} alt={data.weather[0].main} />
      <h2 className={style.temp}>{Math.round(data.main.temp)}&#176;C</h2>
      <ul className={style.btnList}>
        <li><button className={style.reload} onClick={()=>reloadWeather(data.id,data)} type="button"><img className={style.icon} src={reloadIcon} alt="reload"/></button></li>
        <li><button className={style.like}type="button"><img className={style.icon} src={heartIcon} alt="heart" /></button></li>
        <li><button className={style.more}type="button" onClick={handleSeeMore}>See More</button></li>
        <li><button className={style.delete}type="button" onClick={handleDeleteAnimation}><img className={style.icon} src={deleteIcon} alt="bin" /></button></li>
      </ul>
    </li>
  );
}
export default CityWeatherItem;