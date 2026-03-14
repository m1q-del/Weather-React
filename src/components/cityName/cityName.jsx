import { useState } from "react"
import Header from "../header/header"
import './cityName.css'
import Weather from "../weather/weather"

const YoureCity = () =>{
    const [city, setCity] = useState("")
    const [display, setDisplay] = useState(localStorage.getItem("userCity") || "")
    const [cities, setCities] = useState(["Санкт-Петербург", "Москва", "Новосибирск"])
    const [error, setError] = useState("")

    const handleCityName = (e) => {
        e.preventDefault()

        const allCities = [
                "Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург", "Казань", 
                "Нижний Новгород", "Челябинск", "Самара", "Омск", "Ростов-на-Дону", 
                "Уфа", "Красноярск", "Воронеж", "Пермь", "Волгоград", "Краснодар", 
                "Саратов", "Тюмень", "Тольятти", "Ижевск", "Барнаул", "Ульяновск", 
                "Иркутск", "Хабаровск", "Ярославль", "Владивосток", "Махачкала", 
                "Томск", "Оренбург", "Кемерово", "Новокузнецк", "Рязань", "Астрахань", 
                "Набережные Челны", "Пенза", "Липецк", "Киров", "Чебоксары", 
                "Тула", "Калининград", "Курск", "Сочи", "Севастополь", "Симферополь",
                "Гродно", "Минск", "Брест", "Витебск", "Гомель", "Могилев",
                "Киев", "Харьков", "Одесса", "Днепр", "Донецк", "Запорожье", "Львов",
                "Алматы", "Нур-Султан", "Шымкент", "Караганда", "Актобе", "Тараз",
                "Баку", "Ереван", "Тбилиси", "Кутаиси", "Бишкек", "Ош", "Душанбе", 
                "Худжанд", "Ташкент", "Самарканд", "Бухара", "Ашхабад", "Якутск", "Лондон"
        ]

        const trueCity = allCities.includes(city.trim())
        const isValid = /^[а-яА-ЯёЁ\s-]+$/.test(city.trim())

        if(city.trim() && isValid && trueCity){
            setDisplay(city)
            saveCity(city)
            setCities([...cities,city])
            setError("")
        }else if(!isValid){
            setError("Неправильные символы")
        }else if(!trueCity){
            setError("Такого города нету")
        }
        setCity("")
    }

    const saveCity = (city) =>{
        localStorage.setItem("userCity" , city)
    }

    return (
        <>
            <Header 
                cityName={display}
                cities ={cities}
                showCity = {setDisplay}
            />
            
            <form onSubmit={handleCityName}>
                <input 
                    type="text" 
                    className="city-inp" 
                    placeholder="Введи название города"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button type="submit" className="submit-btn">
                    Сохранить город
                </button>
            </form>

            {error && <span className="error-name">{error}</span>}

            <Weather city={display}/>
        </>
    )
}

export default YoureCity