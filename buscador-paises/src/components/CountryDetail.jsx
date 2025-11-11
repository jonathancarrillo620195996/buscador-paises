import { useEffect, useState } from 'react'
import weatherService from '../services/weather'

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    if (country.capital && country.capital.length > 0) {
      weatherService.getWeather(country.capital[0])
        .then(data => setWeather(data))
        .catch(() => setWeather(null))
    }
  }, [country])

  return (
    <div className="card">
      <h2>{country.name.common}</h2>
      <p><b>Capital:</b> {country.capital ? country.capital[0] : '—'}</p>
      <p><b>Área:</b> {country.area} km²</p>

      <h3>Idiomas</h3>
      <ul>
        {Object.values(country.languages || {}).map(l => <li key={l}>{l}</li>)}
      </ul>
      <img src={country.flags.png} alt="bandera" width="150" />

      {weather && (
        <div className="weather">
          <h3>Clima en {country.capital[0]}</h3>
          <p>Temperatura: {weather.current.temp_c} °C</p>
          <p>Viento: {weather.current.wind_kph} km/h</p>
          <p>Condición: {weather.current.condition.text}</p>
          <img
            src={weather.current.condition.icon}
            alt="icono del clima"
          />
        </div>
      )}
    </div>
  )
}

export default CountryDetail

