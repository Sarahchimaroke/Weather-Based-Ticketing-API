const axios = require('axios');
 require('dotenv').config();  
console.log("OPENWEATHER_API_KEY:", process.env.OPENWEATHER_API_KEY);


const getWeather = async (city) => {
  try {
    
    const apiKey = "92448387a04dcd521773eee2a5100240";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);
    const data = response.data;

    return {
      main: data.weather[0].main,
      description: data.weather[0].description,
      temp_c: data.main.temp,
      humidity: data.main.humidity,
      wind_speed: data.wind.speed,
      raw: data
    };
  } catch (error) {
    console.error('Error fetching weather data:', error.message);
    return null;
  }
};

module.exports = { getWeather };
