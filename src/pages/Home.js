import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherService";

function Home() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    const data = await getWeather(city);
    setWeather(data);
  };

  return (
    <div>
      <h1>Weather Dashboard</h1>

      {/* ✅ City Selector */}
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="London">London</option>
        <option value="New York">New York</option>
        <option value="Delhi">Delhi</option>
        <option value="Tokyo">Tokyo</option>
      </select>

      {/* ✅ Weather Display */}
      {weather && (
        <div className="card">
          <h2>{weather.name}</h2>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>☁ Condition: {weather.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default Home;