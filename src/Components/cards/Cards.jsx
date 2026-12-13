import { FiSun } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { RxReload } from "react-icons/rx";
import "./Cards.css"
export default function Cards({ data }) {
    if (!data || data.length === 0) {
        return <div className="countryError"><p>Введіть місто для відображення інформації</p></div>

    }
    console.log(typeof data, data);
    console.log(Array.isArray(data));

    return (
        <div id="weather" className="cards" >
            {data.map((item, index) => (
                <div key={index} className="cards-box">
                    <div className="cards-box-place" >
                        <p className="cards-box-place-city">{item.name}</p>
                        <p className="cards-box-place-country">{item.sys.country}</p>
                    </div>
                    <h3 className="cards-box-time">
                        {new Date((item.dt + item.timezone) * 1000)
                            .toISOString()
                            .slice(11, 16)}
                    </h3>
                    <div className="cards-box-forecast">
                        <button className="cards-box-forecast-btn">Hourly forecast</button>
                        <button className="cards-box-forecast-btn">Weekly forecast</button>
                    </div>
                    <div className="cards-box-div">
                        <h3 className="cards-box-div-date">
                            {new Date((item.dt + item.timezone) * 1000)
                                .toISOString()
                                .slice(0, 10)
                                .split("-")
                                .reverse()
                                .join(".")}
                        </h3>
                        <span className="cards-box-line"></span>
                        <h3 className="cards-box-div-date">
                            {new Date((item.dt + item.timezone) * 1000)
                                .toISOString()
                                .slice(0, 10)
                                .split("-")
                                .map(Number)
                                .length > 0
                                ? new Date((item.dt + item.timezone) * 1000)
                                    .toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" })
                                : ""}
                        </h3>                    </div>
                    <FiSun className="weatherIcon" />
                    <h3 className="cards-box-deg" >{Math.round(item.main.temp)}℃</h3>
                    <div className="cards-box-reaction">
                        <div className="cards-box-reactions-reLike">
                            <RxReload className="cards-box-reaction-reLike-reload" />
                            <FaRegHeart className="cards-box-reaction-reLike-like" />
                        </div>
                        <button className="cards-box-reaction-seeMore" >See more</button>
                        <RiDeleteBin5Line className="cards-box-reaction-delete" />
                    </div>
                </div>
            ))}
        </div>
    )
}