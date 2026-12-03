
function WeatherDetails({ weather }) {

    if (!weather) {
        return null;
    }

    return (
        <div className="weather-details">

            <div className="detail-box">
                <h4>Humidity</h4>
                <p>{weather.main.humidity}%</p>
            </div>

            <div className="detail-box">
                <h4>Wind Speed</h4>
                <p>{weather.wind.speed} m/s</p>
            </div>

            <div className="detail-box">
                <h4>Pressure</h4>
                <p>{weather.main.pressure} hPa</p>
            </div>

            <div className="detail-box">
                <h4>Visibility</h4>
                <p>{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>

        </div>
    );
}

export default WeatherDetails;
