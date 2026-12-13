
import "./Forecast.css";

function Forecast({ forecast = [] }) {

    const dailyForecast = Object.values(
        forecast.reduce((acc, item) => {
            const date = item.dt_txt.split(" ")[0];

            if (!acc[date]) {
                acc[date] = {
                    date,
                    min: item.main.temp_min,
                    max: item.main.temp_max,
                    weather: item.weather[0],
                };
            } else {
                acc[date].min = Math.min(acc[date].min, item.main.temp_min);
                acc[date].max = Math.max(acc[date].max, item.main.temp_max);
            }
            return acc;
        }, {})
    ).slice(0, 5);
    console.log("Forecast:", forecast);
    return (

        <div className="forecast">
            <h2 className="forecast-title">5-day forecast</h2>
            <div className="forecast-list">
                {dailyForecast.map((day) => (
                    <div className="forecast-container" key={day.date}>
                        <h3 className="forecast-container-headline">
                            {new Date(day.date).toLocaleDateString("en-GB", {
                                weekday: "short",
                                day: "numeric",
                                month: "short"
                            })}
                        </h3>
                        <div className="forecast-container-box">
                            <img
                                className="forecast-container-box-icon"
                                src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
                                alt={day.weather.description}
                            />
                            <h3 className="forecast-container-box-deg">
                                {Math.round(day.max)}/{Math.round(day.min)}℃
                            </h3>
                        </div>
                        <h3 className="forecast-container-deg">
                            {day.weather.description}
                        </h3>
                    </div>
                ))}
            </div>
        </div>
        
    );
}

export default Forecast;
