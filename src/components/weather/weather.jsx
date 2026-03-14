import axios from "axios";
import { useState, useEffect } from "react";
import "./weather.css"

const Weather = ({city}) => {
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if(!city) return

        const fetchWeather = async () => {
            setLoading(true)
            setError("")

            try {
                const response = await axios.get(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0d531ce69d96c2f7381df647cb611991&units=metric&lang=ru`
                )
                setWeather(response.data)
            } catch(err) {
                setError("Не удалось загрузить погоду")
            } finally {
                setLoading(false)
            }
        }

        fetchWeather()
    }, [city])

    if(loading) return <div className="weather-loading">Загрузка погоды...</div>
    if(error) return <div className="weather-error">{error}</div>
    if(!weather) return null

    return (
        <div className="weather-card">
            <div className="weather-main">
                <img 
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={weather.weather[0].description}
                />
                <div className="weather-temp">
                    {Math.round(weather.main.temp)}°C
                </div>
            </div>
            
            <div className="weather-desc">
                {weather.weather[0].description}
            </div>
            
            <div className="weather-details">
                <div>💧 {weather.main.humidity}%</div>
                <div>💨 {weather.wind.speed} м/с</div>
            </div>
        </div>
    )
}

export default Weather