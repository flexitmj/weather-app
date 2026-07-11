import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import { getWeather, getForecast } from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState({
    city: "Lagos",
    temperature: 29,
    feelsLike: 31,
    humidity: 75,
    wind: 3,
    condition: "Sunny ☀️",
  });

  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(city) {
    try {
      setLoading(true);
      setError("");

      const weatherData = await getWeather(city);
      const forecastData = await getForecast(city);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <h1>🌤 Weather App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading weather...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <>
          <WeatherCard
            city={weather.city}
            temperature={weather.temperature}
            feelsLike={weather.feelsLike}
            humidity={weather.humidity}
            wind={weather.wind}
            condition={weather.condition}
          />

          <Forecast forecast={forecast} />
        </>
      )}
    </div>
  );
}

export default App;
