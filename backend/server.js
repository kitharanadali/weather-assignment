require('dotenv').config();
const express = require('express');
const fs = require('fs/promises');
const axios = require('axios');
const cors = require('cors');
const { auth } = require('express-oauth2-jwt-bearer');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;

const cache = new Map();
const TTL = 5*60*1000; // 5 minutes

let cities = [];

async function loadCities() {
  const raw = await fs.readFile('./cities.json', 'utf8');
  const arr = JSON.parse(raw);
  cities = arr.map(c => ({ id: c.CityCode.toString(), name: c.Name })).filter(c => c.id && c.name);
}

async function fetchWeatherFromApi(cityId) {
  const url = `https://api.openweathermap.org/data/2.5/weather?id=${cityId}&appid=${OPENWEATHER_KEY}&units=metric`;
  const res = await axios.get(url);
  const body = res.data;
  return {
    name: body.name,
    description: body.weather?.[0]?.description || '',
    temp: body.main?.temp || null,
    raw: body
  };
}

const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}/`,
});

app.get('/api/cities', (req, res) => res.json(cities));

app.get('/api/weather/:cityId', /*checkJwt,*/ async (req, res) => {
  const cityId = req.params.cityId;
  const cached = cache.get(cityId);
  if (cached && Date.now() - cached.ts < TTL) return res.json({ cached: true, ...cached.data });
  try {
    const data = await fetchWeatherFromApi(cityId);
    cache.set(cityId, { data, ts: Date.now() });
    res.json({ cached: false, ...data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to get weather' });
  }
});

(async () => {
  await loadCities();
  app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
})();
