const axios = require('axios');

exports.getWeather = async (req,res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: 'City is required' });

  try {
    const key = process.env.OPENWEATHER_API_KEY;
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`);
    const d = response.data;
    res.json({
      city: d.name,
      temperature: d.main.temp,
      description: d.weather[0].description,
      icon: d.weather[0].icon
    });
  } catch (err) {
    console.error('Weather error', err.response?.data || err.message);
    const status = err.response?.status || 500;
    res.status(status).json({ error: 'Failed to fetch weather data' });
  }
};
