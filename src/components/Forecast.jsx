function Forecast({ forecast }) {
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

  function formatDate(dateString) {
    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div>
      <h3>5-Day Forecast</h3>

      {forecast.map((day) => (
        <div className="forecast-card" key={day.dt}>
          <h4>{formatDate(day.dt_txt)}</h4>

          <p>🌡 {Math.round(day.main.temp)}°C</p>

          <p>
            {getIcon(day.weather[0].main)} {day.weather[0].main}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
