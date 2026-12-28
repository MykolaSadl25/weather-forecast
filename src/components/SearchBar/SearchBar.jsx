import { useContext, useState } from "react";
import searchIcon from "../../assets/images/search.png";
import { WeatherContext } from "../../context/WeatherContext";
import style from "./SearchBar.module.css";
// test
function SearchBar() {
  const [search, setSearch] = useState("");
  const {searchWeather,weatherData}=useContext(WeatherContext);
  const handleSubmit = (evt)=>{
    evt.preventDefault()
    searchWeather(search)
    setSearch("")
  }
  return (
    <form onSubmit={handleSubmit} className={style.form}>
      <input
        className={style.input}
        type="text"
        placeholder="Search location..."
        value={search}
        onChange={(evt)=>setSearch(evt.target.value)}
      />
      <button className={style.btn} type="submit">
        <img src={searchIcon} alt="Search" />
      </button>
    </form>
  );
}

export default SearchBar;
