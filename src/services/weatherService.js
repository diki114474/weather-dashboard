const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

export const fetchWeather = async (city) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();
    console.log("API DATA:", data); // 🔥 important for debugging

    return data;
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
};