
function WeatherCard({ weather }) {

    if (!weather) {
        return null;
    }

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

    return (
        <div className="weather-card">

            <h2>
                {weather.name}, {weather.sys.country}
            </h2>

            <p className="weather-date">
                {new Date().toLocaleDateString("en-CA", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                })}
            </p>

            <img
                src={iconUrl}
                alt={weather.weather[0].description}
                className="weather-icon"
            />

            <h1>{Math.round(weather.main.temp)}°C</h1>

            <h3 className="weather-condition">
                {weather.weather[0].description}
            </h3>

            <p>
                Feels like {Math.round(weather.main.feels_like)}°C
            </p>

        </div>
    );
}

export default WeatherCard;
