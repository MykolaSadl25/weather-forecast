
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
  const monthYear = now.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const day = now.getDate();
  return (
    <section>
      <h1>Weather dashboard</h1>

      <div>
        <p>
          Create your personal list of favorite cities and always be aware of
          the weather.
        </p>
        {/* <p>October 2023 Friday, 13th</p> */}
         <p>{`${monthYear} ${weekday}, ${day}${suffix(day)}`}</p>
      </div>

      {children}
    </section>
  );
}

export default Hero;
