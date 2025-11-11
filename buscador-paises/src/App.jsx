import { useState, useEffect } from 'react'
import countriesService from './services/countries'
import CountryList from './components/CountryList'
import CountryDetail from './components/CountryDetail'

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    countriesService.getAll().then(data => setCountries(data))
  }, [])

  const handleChange = (e) => {
    setFilter(e.target.value)
    setSelected(null)
  }

  const filtered = countries.filter(c =>
  c.name.common.toLowerCase().startsWith(filter.toLowerCase())
  )


  return (
    <div className="container">
      <h1>Buscador de Países</h1>
      <input
        placeholder="Escribe un país..."
        value={filter}
        onChange={handleChange}
      />
      <div>
        {selected ? (
          <CountryDetail country={selected} />
        ) : (
          <CountryList countries={filtered} onShow={setSelected} />
        )}
      </div>
    </div>
  )
}

export default App