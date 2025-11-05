import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";



export default function WeatherApp(){

    let [weatherInfo, setWeatherinfo] = useState({
        city: "Satara",
        feelsLike: 21.87,
        humidity: 92,
        temp: 21.28,
        tempMax: 21.28,
        tempMin: 21.28,
        weather: "overcast clouds",
    });

    let updateInfo =(newInfo)=>{
        setWeatherinfo(newInfo);
    }

    return(
        <div>
            <h1>Weather App </h1>   
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>     
        </div>
    );

}