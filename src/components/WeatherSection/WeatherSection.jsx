import style from "../WeatherSection/WeatherSection.module.css"

function WeatherSection({children}) {
    return (
        <section className={style.section}>
            {children}
        </section>
    )
}
export default WeatherSection