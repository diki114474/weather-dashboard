import axios from "axios";

const API_KEY = "5c3d975b6855a25eec2757d1329319f0";

export const getWeather = async (city) => {
  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );
  return res.data;
};