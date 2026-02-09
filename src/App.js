import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://xcountries-backend.labs.crio.do/all")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
      });
  }, []);

  return (
    <div className="container">
      {countries.length === 0 && <p>Loading...</p>}
      {countries.map((country) => (
        <div className="card" key={country.code}>
          <img
            src={country.flag}
            alt={`Flag of ${country.name}`}
          />
          <p>{country.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
