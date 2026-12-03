
import axios from "axios";
import { from, map } from "rxjs";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
console.log("API key loaded:", Boolean(API_KEY));
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const getWeatherByCity = (city) => {
    return from(
        axios.get(BASE_URL, {
            params: {
                q: city,
                appid: API_KEY,
                units: "metric"
            }
        })
    ).pipe(
        map((response) => response.data)
    );
};
