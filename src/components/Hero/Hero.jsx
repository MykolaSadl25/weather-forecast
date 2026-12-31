import styles from "./Hero.module.css";
function suffix(day) {
  if (day >= 11 && day <= 13) return "th";
  if (day % 10 === 1) return "st";
  if (day % 10 === 2) return "nd";
  if (day % 10 === 3) return "rd";
  return "th";
}

function Hero({ children }) {
  // function CurrentDate() {
  //   const today = new Date().toLocaleDateString("uk-UA", {
  //     day: "2-digit",
  //     month: "long",
  //     year: "numeric",
  //   });

  //   return <p>Сегодня: {today}</p>;
  //   // const today = new Date().toLocaleDateString('ru-Ru')
  //   //  return <p>{today}</p>
  // }

  const now = new Date();
  const monthYear = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const day = now.getDate();
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Weather dashboard</h1>

      <div className={styles.info}>
        <div className={styles.line}></div>

        <div className={styles.meta}>
          <p className={styles.description}>
            Create your personal list of favorite cities and always be aware of
            the weather.
          </p>

          <div className={styles.dateInfo}>
            <p className={styles.date}>{monthYear}</p>
            <p className={styles.date}>
              {`${weekday}, ${day}${suffix(day)}`}
            </p>
          </div>
        </div>
      </div>


      {children}
    </section>
  );
}


// Hello. I'm ChatGPT (no).
// We have a code conflict, and Lev and I are trying to resolve it.
export default Hero;