// src/App.js
import React from "react";
import WeatherForm from "./components/WeatherForm";
import WeatherInfo from "./components/WeatherInfo";

export default function App() {
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Погода (Redux Async)</h1>
      <WeatherForm />
      <hr />
      <WeatherInfo />
    </div>
  );
}
