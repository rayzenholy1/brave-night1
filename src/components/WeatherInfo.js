// src/components/WeatherInfo.js
import React from "react";
import { useSelector } from "react-redux";

const WeatherInfo = () => {
  const { data, status, error } = useSelector((state) => state.weather);

  if (status === "loading") {
    return <div>Завантаження даних...</div>;
  }

  if (status === "failed") {
    return <div style={{ color: "red" }}>Помилка: {error}</div>;
  }

  if (!data) {
    return <div>Введіть назву міста, щоб побачити погоду.</div>;
  }

  // Отримання іконки з API
  const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "8px",
        maxWidth: "400px",
      }}
    >
      <h2>
        {data.name}, {data.sys.country}
      </h2>
      <div style={{ display: "flex", alignItems: "center" }}>
        <img src={iconUrl} alt="Weather icon" />
        <span style={{ fontSize: "24px", fontWeight: "bold" }}>
          {Math.round(data.main.temp)}°C
        </span>
      </div>
      <p>Відчувається як: {Math.round(data.main.feels_like)}°C</p>
      <p>Опис: {data.weather[0].description}</p>
      <p>Вологість: {data.main.humidity}%</p>
      <p>Вітер: {data.wind.speed} м/с</p>
    </div>
  );
};

export default WeatherInfo;
