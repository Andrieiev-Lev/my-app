import "./More.css"
import { FaCloudRain } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";
import { LuWind } from "react-icons/lu";
import { IoMdSpeedometer } from "react-icons/io";
import { FaTemperatureHigh } from "react-icons/fa";
function More({ data }) {
    return (
        <div className="more-main-container" >
            {data.map((item, index) => (
                <div className="more-container" >
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Feels like</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.main.feels_like)} ℃</h3>
                        <FaTemperatureHigh className="more-container-box-icon" />
                    </div>
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Min ℃</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.main.feels_like)} ℃</h3>
                        <h3 className="more-container-box-headline">Max ℃</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.main.feels_like)} ℃</h3>
                    </div>
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Humidity</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.main.humidity)} %</h3>
                        <FaCloudRain  className="more-container-box-icon" />
                    </div>
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Pressure</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.main.pressure)} Pa</h3>
                        <IoMdSpeedometer className="more-container-box-icon" />
                    </div>
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Wind speed</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.wind.speed)} m/s</h3>
                        <LuWind className="more-container-box-icon" />
                    </div>
                    <div key={index} className="more-container-box">
                        <h3 className="more-container-box-headline">Visibility</h3>
                        <h3 className="more-container-box-deg">{Math.round(item.visibility)} </h3>
                        <FaEye className="more-container-box-icon" />
                    </div>
                </div>
            ))}
        </div>
    )
}
export default More