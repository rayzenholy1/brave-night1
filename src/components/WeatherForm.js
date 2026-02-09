// src/components/WeatherForm.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchWeather, clearWeather } from "../store/weatherSlice";

const WeatherForm = () => {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      // Відправляємо об'єкт з містом та країною
      dispatch(fetchWeather({ city, country }));
    }
  };

  const handleClear = () => {
    setCity("");
    setCountry("");
    dispatch(clearWeather());
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Введіть місто (напр. Kyiv)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
        style={{ padding: "8px", marginRight: "10px" }}
      />

      {/* Завдання 2: Поле для країни */}
      <input
        type="text"
        placeholder="Код країни (напр. UA, US)"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        style={{ padding: "8px", marginRight: "10px", width: "180px" }}
      />

      <button type="submit" style={{ padding: "8px 16px" }}>
        Пошук
      </button>
      <button
        type="button"
        onClick={handleClear}
        style={{ marginLeft: "10px", padding: "8px" }}
      >
        Очистити
      </button>
    </form>
  );
};

export default WeatherForm;
