const CountryList = ({ countries, onShow }) => {
  if (!countries) return null
  if (countries.length > 10) {
    return <p>Demasiados resultados, especifica más la búsqueda.</p>
  }

  if (countries.length === 1) {
    onShow(countries[0])
    return null
  }

  return (
    <ul>
      {countries.map(c => (
        <li key={c.name.common}>
          {c.name.common}
          <button onClick={() => onShow(c)}>Mostrar</button>
        </li>
      ))}
    </ul>
  )
}

export default CountryList