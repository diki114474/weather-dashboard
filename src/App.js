import React, { useState, useEffect } from "react";
import "./App.css";
import { getWeather } from "./services/weatherService";

function App() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);

  // Fetch weather when city changes
  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  return (
    <div className="App">
      <h1>🌤 Weather Dashboard</h1>

      {/* City Selector */}
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="London">London</option>
        <option value="Tokyo">Tokyo</option>
        <option value="New York">New York</option>
        <option value="Paris">Paris</option>
      </select>

      {/* Weather Display */}
      {weather && (
        <div className="weather-box">
          <h2>{weather.name}</h2>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>☁ Condition: {weather.weather[0].main}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;