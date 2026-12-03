
import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";

import { getWeatherByCity } from "./services/weatherService";

import "./App.css";

function App() {

    const [city, setCity] = useState("Toronto");
    const [searchCity, setSearchCity] = useState("Toronto");

    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!searchCity) {
            return;
        }

        setLoading(true);
        setError("");

        const subscription = getWeatherByCity(searchCity).subscribe({

            next: (data) => {
                setWeather(data);
            },

            error: (err) => {
                setWeather(null);

                setError(
                    err.response?.data?.message ||
                    "Unable to retrieve weather information."
                );

                setLoading(false);
            },

            complete: () => {
                setLoading(false);
            }

        });

        return () => {
            subscription.unsubscribe();
        };

    }, [searchCity]);

    const handleSearch = () => {
        const trimmedCity = city.trim();

        if (trimmedCity !== "") {
            setSearchCity(trimmedCity);
        }
    };

    return (

        <div className="app-container">

            <div className="weather-container">

                <header className="app-header">
                    <h1>Weather App</h1>
                    <p>Check the current weather anywhere in the world.</p>
                </header>

                <SearchBar
                    city={city}
                    onCityChange={setCity}
                    onSearch={handleSearch}
                    loading={loading}
                />

                {loading && (
                    <p className="status-message">
                        Loading weather information...
                    </p>
                )}

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {weather && !loading && !error && (

                    <>
                        <WeatherCard weather={weather} />

                        <WeatherDetails weather={weather} />
                    </>

                )}

                <footer className="app-footer">
                    Powered by OpenWeatherMap
                </footer>

            </div>

        </div>

    );
}

export default App;
