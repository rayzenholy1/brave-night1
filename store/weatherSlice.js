// src/store/weatherSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Встав сюди свій ключ!
const API_KEY = "ТВІЙ_API_KEY_З_OPENWEATHERMAP";

// Асинхронний екшн (Thunk)
export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async ({ city, country }, { rejectWithValue }) => {
    try {
      // Формуємо запит. Якщо країна є, додаємо її через кому
      let query = city;
      if (country) {
        query += `,${country}`;
      }

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric&lang=ua`
      );

      return response.data; // Це піде в action.payload
    } catch (error) {
      // Якщо місто не знайдено або помилка ключа
      return rejectWithValue(
        error.response?.data?.message || "Помилка завантаження"
      );
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: null, // Тут будуть дані про погоду
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null, // Повідомлення про помилку
  },
  reducers: {
    // Тут можна додати звичайні редюсери, наприклад очищення даних
    clearWeather: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.data = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearWeather } = weatherSlice.actions;
export default weatherSlice.reducer;
