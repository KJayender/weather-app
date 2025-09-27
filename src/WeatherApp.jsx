import SearchBox from "./SearchBox.jsx";
import InfoBox from "./infoBox.jsx";
import {useState} from "react";


export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo] = useState({
        city: "DisneyLand",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
    });
    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Sonu</h2>
            <SearchBox updateInfo={updateInfo}></SearchBox>
            <InfoBox info={weatherInfo}></InfoBox>
        </div>
    );
}