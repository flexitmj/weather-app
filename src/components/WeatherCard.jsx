function WeatherCard({
  city,
  temperature,
  feelsLike,
  humidity,
  wind,
  condition,
}) {
  function getIcon(condition) {
    switch (condition) {
      case "Clear":
        return "☀️";
      case "Clouds":
        return "☁️";
      case "Rain":
        return "🌧️";
      case "Thunderstorm":
        return "⛈️";
      case "Snow":
        return "❄️";
      case "Mist":
        return "🌫️";
      default:
        return "🌤️";
    }
  }

  return (
    <div className="weather-card">
      <h2>{city}</h2>

      <p>
        <strong>🌡 Temperature:</strong> {temperature.toFixed(1)}°C
      </p>

      <p>
        <strong>🥵 Feels Like:</strong> {feelsLike.toFixed(1)}°C
      </p>

      <p>
        <strong>💧 Humidity:</strong> {humidity}%
      </p>

      <p>
        <strong>💨 Wind:</strong> {wind} m/s
      </p>

      <p>
        <strong>Condition:</strong> {getIcon(condition)} {condition}
      </p>
    </div>
  );
}

export default WeatherCard;
