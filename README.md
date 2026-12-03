# Weather App – COMP3123 Lab Test 2

## Project Description

This project is a Weather Application developed using React for COMP3123 Lab Test 2.

The application allows users to search for any city and view its current weather information using the OpenWeatherMap API.

The application displays the city's name, country, current temperature, weather conditions, weather icon, humidity, wind speed, atmospheric pressure, and visibility.

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Axios
- RxJS
- OpenWeatherMap API

## API Used

This project uses the OpenWeatherMap Current Weather API.

API Documentation: https://openweathermap.org/current

## Application Features

- Search for weather information by city.
- Display current temperature in Celsius.
- Display weather conditions and descriptions.
- Display weather icons.
- Display humidity.
- Display wind speed.
- Display atmospheric pressure.
- Display visibility.
- Display loading messages while retrieving weather information.
- Display error messages for invalid city searches.
- Responsive user interface.

## React Concepts Implemented

- **Props:** Used to pass weather information and functions between components.
- **useState:** Used to manage city input, weather information, loading status, and errors.
- **useEffect:** Used to retrieve weather information when the searched city changes.
- **RxJS Observables:** Used to handle asynchronous API requests.
- **Axios:** Used to communicate with the OpenWeatherMap API.

## Project Structure

src/
├── components/
│   ├── SearchBar.jsx
│   ├── WeatherCard.jsx
│   └── WeatherDetails.jsx
├── services/
│   └── weatherService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Installation and Setup

1. Clone the GitHub repository.
2. Open the project directory.
3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root directory.
5. Add your OpenWeatherMap API key:

```env
VITE_OPENWEATHER_API_KEY=YOUR_API_KEY
```

6. Start the development server:

```bash
npm run dev
```

7. Open the local URL provided by Vite in your browser.

## Assumptions and Notes

- An active OpenWeatherMap API key is required.
- Temperature is displayed in Celsius.
- Wind speed is displayed in metres per second.
- Weather information requires an internet connection.
- The application retrieves current weather information rather than a multi-day forecast.

## Screenshots

Screenshots of the application and API testing results will be included in the project documentation.

## Developer Information

- **Student Name:** Isaac Natera
- **Student ID:** 101554429
- **Course:** COMP3123
- **Project:** Lab Test 2 – Weather App
