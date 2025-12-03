const { v4: uuidv4 } = require('uuid');
const pool = require('../models/db');
const { getWeather } = require('./weatherService');

const createTicket = async (ticketData) => {
  const { title, description, event_date, base_price, location } = ticketData;
  const id = uuidv4();
  let adjusted_price = base_price;

 
  const weather = await getWeather(location.city);
  let weather_info = null;

  if (weather) {
    weather_info = weather.raw;

   
    const rainMultiplier = parseFloat(process.env.WEATHER_PRICE_RULES_RAIN_MULTIPLIER) || 1.10;
    const snowMultiplier = parseFloat(process.env.WEATHER_PRICE_RULES_SNOW_MULTIPLIER) || 1.15;
    const heatMultiplier = parseFloat(process.env.WEATHER_PRICE_RULES_HEAT_MULTIPLIER) || 1.05;
    const coldMultiplier = parseFloat(process.env.WEATHER_PRICE_RULES_COLD_MULTIPLIER) || 1.05;

    if (weather.main.toLowerCase().includes('rain')) {
      adjusted_price *= rainMultiplier;
    } else if (weather.main.toLowerCase().includes('snow')) {
      adjusted_price *= snowMultiplier;
    }

    if (weather.temp_c >= 35) {
      adjusted_price *= heatMultiplier;
    } else if (weather.temp_c <= 5) {
      adjusted_price *= coldMultiplier;
    }

    adjusted_price = Math.round(adjusted_price * 100) / 100; 
  }

  const query = `
    INSERT INTO tickets (id, title, description, event_date, base_price, adjusted_price, weather_info)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *
  `;
  const values = [id, title, description, event_date, base_price, adjusted_price, weather_info];
  const result = await pool.query(query, values);

  return result.rows[0];
};

const getAllTickets = async () => {
  const query = 'SELECT * FROM tickets ORDER BY created_at DESC';
  const result = await pool.query(query);
  return result.rows;
};

const getTicketById = async (id) => {
  const query = 'SELECT * FROM tickets WHERE id = $1';
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = { createTicket, getAllTickets, getTicketById };
