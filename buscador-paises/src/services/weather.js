import axios from 'axios'

const getWeather = (city) => {
  const apiKey = import.meta.env.VITE_WEATHER_KEY
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&lang=es`

  return axios.get(url).then(res => res.data)
}

export default { getWeather }
