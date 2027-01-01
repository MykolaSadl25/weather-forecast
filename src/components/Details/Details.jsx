// деталі про вологості і тд4

import { useContext } from "react";
import { WeatherContext } from "../../context/WeatherContext";
import styles from "./Details.module.css";

function Details() {

    if (!weather) return null;

  return (
    <section className={styles.details}>
      <ul>
        <li>
          <h2></h2>
          <p></p>
          <img src="" alt="" />
        </li>
        <li>
          <h2>Feels like</h2>
          <p></p>
          <img src="" alt="" />
        </li>
        <li>
          <h2>Min ℃</h2>
          <p></p>
          <h2>Max ℃</h2>
          <p></p>
        </li>
        <li>
          <h2>Humidity</h2>
          <p></p>
          <img src="" alt="" />
        </li>
        <li>
          <h2>Pressure</h2>
          <p></p>
          <img src="" alt="" />
        </li>
        <li>
          <h2>Wind speed</h2>
          <p></p>
          <img src="" alt="" />
        </li>
        <li>
          <h2>Visibility</h2>
          <p></p>
          <img src="" alt="" />
        </li>
      </ul>
    </section>
  );
}

export default Details;
