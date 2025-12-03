const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();


app.use(cors());
app.use(express.json());


const ticketRoutes = require("./routes/tickets");
app.use("/tickets", ticketRoutes);

const weatherRoutes = require("./routes/weather");
app.use("/weather", weatherRoutes); 

module.exports = app;
