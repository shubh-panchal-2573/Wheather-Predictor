import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {

    let [weatherInfo, setWeatherInfo] = useState({
        city: "Pune",
        feelsLike: 24.84,
        temp: 25.05,
        tempMax: 25.05,
        tempMin: 25.05,
        humidity: 40,
        weather: "haze",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div>
            <h2 style={{ textAlign: "center" }}>Weather App By Shubham</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}