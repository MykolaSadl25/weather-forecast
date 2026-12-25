function Hero({ children }) {
  return (
    <section>
      <h1>Weather dashboard</h1>

      <div>
        <p>
          Create your personal list of favorite cities and always be aware of
          the weather.
        </p>
        <p>October 2023 Friday, 13th</p>
      </div>

      {children}
    </section>
  );
}

export default Hero;