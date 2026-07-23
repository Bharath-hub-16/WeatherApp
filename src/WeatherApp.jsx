import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
const [weatherInfo,setWeatherInfo] = useState({
     feelsLike: 38.06,
    humidity: 43,
    temp: 34.95,
    tempMax: 34.95,
    tempMin: 34.95,
    weather: "broken clouds",
})

let updateInfo = (newinfo) =>{
    setWeatherInfo(newinfo);
}

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Weather App By Sigma</h1>
      <SearchBox updateInfo ={updateInfo} />
      <InfoBox  info = {weatherInfo}/>
    </div>
  );
}
