import { useEffect, useState } from "react";
import { fetchWeather } from "./services/weatherService";

function App() {
  const [city, setCity] = useState("Paris");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      const data = await fetchWeather(city);
      console.log("API DATA:", data); // 👈 IMPORTANT
      setWeather(data);
    };

    loadWeather();
  }, [city]);

  return (
    <div>
      <h1>Weather Dashboard</h1>

      <select onChange={(e) => setCity(e.target.value)}>
        <option>Paris</option>
        <option>London</option>
        <option>New York</option>
      </select>

      {weather && (
        <div>
          <h2>{weather.city}</h2>
          <p>🌡 Temp: {weather.temperature}°C</p>
          <p>🌤 {weather.description}</p>
          <p>💧 Humidity: {weather.humidity}</p>
          <p>🌬 Wind: {weather.wind}</p>
        </div>
      )}
    </div>
  );
}

export default App;