import { createContext,useState } from "react";
// test
export const WeatherContext = createContext()

export function WeatherProvider({children}){
    const [weatherData,setWeatherData]=useState([])
    const [query,setQuery]=useState("")
    const [isLoading,setIsLoading]=useState(false)
    const [error,setError]=useState(null)
    const searchWeather = async (city)=>{
        setIsLoading(true)
        setError(null)
        setQuery(city)
        try {
            const API_KEY=import.meta.env.WEATHER_API_KEY
            console.log(API_KEY);
            
        } catch (error) {
            
        }
        }
    return(
        <WeatherContext.Provider value={{searchWeather,weatherData,setWeatherData,query,setQuery,isLoading,setIsLoading,error,setError}}>
            {children}
        </WeatherContext.Provider>
    )
}