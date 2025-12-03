// src/routes/weather.js
const express = require("express");
const router = express.Router();
const { getWeather } = require("../services/weatherService");

router.get("/:city", async (req, res) => { // ONLY :city
  const city = req.params.city;
  const weather = await getWeather(city);

  if (!weather) {
    return res.status(500).json({ message: "Failed to fetch weather" });
  }

  res.json(weather);
});

module.exports = router;

