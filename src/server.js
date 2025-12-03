const app = require("./app");
const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log("OPENWEATHER_API_KEY:", process.env.OPENWEATHER_API_KEY);
});
