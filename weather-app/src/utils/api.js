// OpenWeatherMap API utility functions
let API_KEY = 'feac71673bb167441cd6d9c3117f27fa';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Check if using placeholder key
const isPlaceholderKey = API_KEY === 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';

/**
 * Fetch current weather data for a specific city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data object
 */
export const fetchCurrentWeather = async (city) => {
  if (isPlaceholderKey) {
    throw new Error('API key not configured. Please add your OpenWeatherMap API key to src/utils/api.js');
  }
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    if (!response.ok) {
      throw new Error(`City not found: ${city}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message);
  }
};

/**
 * Fetch 5-day forecast for a specific city
 * @param {string} city - City name
 * @returns {Promise<Object>} Forecast data object
 */
export const fetchForecast = async (city) => {
  if (isPlaceholderKey) {
    throw new Error('API key not configured. Please add your OpenWeatherMap API key to src/utils/api.js');
  }
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );
    if (!response.ok) {
      throw new Error(`City not found: ${city}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message);
  }
};

/**
 * Fetch weather data using coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data object
 */
export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message);
  }
};

/**
 * Get weather icon URL from OpenWeatherMap
 * @param {string} iconCode - Icon code from weather data
 * @returns {string} Icon URL
 */
export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};

/**
 * Parse forecast data to get one forecast per day (simplified)
 * @param {Object} forecastData - Forecast data from API
 * @returns {Array} Array of daily forecasts
 */
export const parseForecastData = (forecastData) => {
  const dailyForecasts = {};

  forecastData.list.forEach((forecast) => {
    const date = new Date(forecast.dt * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    if (!dailyForecasts[date]) {
      dailyForecasts[date] = {
        date,
        dt: forecast.dt,
        temp_max: forecast.main.temp_max,
        temp_min: forecast.main.temp_min,
        description: forecast.weather[0].main,
        icon: forecast.weather[0].icon,
      };
    } else {
      // Keep the highest max temp and lowest min temp for the day
      if (forecast.main.temp_max > dailyForecasts[date].temp_max) {
        dailyForecasts[date].temp_max = forecast.main.temp_max;
      }
      if (forecast.main.temp_min < dailyForecasts[date].temp_min) {
        dailyForecasts[date].temp_min = forecast.main.temp_min;
      }
    }
  });

  // Return first 5 days
  return Object.values(dailyForecasts).slice(0, 5);
};
