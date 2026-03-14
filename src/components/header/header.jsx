import { useState } from "react"
import "./header.css"

const Header = ({cityName, cities, showCity}) => {
    const [open, setOpen] = useState(false)

    const handleShowCity = (selectCity)=>{
        showCity(selectCity)
        setOpen(false)
    }

    return (

        <div className="container">
            <header className="header">
                <span className="city-name">Твой город: {cityName}</span>
            </header>

            <button
            className={`burger-btn ${open ? "open" : ""}`}
            onClick={()=> setOpen(!open)}
            >
                <span className="burger-line"></span>
                <span className="burger-line"></span>
                <span className="burger-line"></span>
            </button>

            {open &&
                <div className="burger-menu">
                    {cities.map((city,index)=>(
                        <div 
                        key={index} className="city-item"
                        onClick={()=> handleShowCity(city)}
                        >
                            {city}
                        </div>
                    ))}
                </div>
            }

        </div>
    )
}

export default Header