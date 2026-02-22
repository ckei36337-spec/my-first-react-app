import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CurrentWeather from './components/CurrentWeather/CurrentWeather';
import Forecast from './components/Forecast/Forecast';
import WeatherHighlights from './components/WeatherHighlights/WeatherHighlights';
import AirConditions from './components/AirConditions/AirConditions';
import Footer from './components/Footer/Footer';
import { fetchCurrentWeather, fetchForecast, parseForecastData } from './utils/api';
import { useLocalStorage } from './hooks/useLocalStorage';
import styles from './App.module.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentCities, setRecentCities] = useLocalStorage('recentCities', []);
  const [currentCity, setCurrentCity] = useState('Harare');

  const handleToggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
  };

  const fetchWeatherData = async (city) => {
    try {
      setLoading(true);
      setError(null);

      const currentData = await fetchCurrentWeather(city);
      setCurrentWeather(currentData);

      const forecastDataRaw = await fetchForecast(city);
      const parsedForecast = parseForecastData(forecastDataRaw);
      setForecastData(parsedForecast);

      setCurrentCity(city);

      setRecentCities((prev) => {
        const filtered = prev.filter(c => c.toLowerCase() !== city.toLowerCase());
        return [city, ...filtered].slice(0, 10);
      });

      setLoading(false);
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError(err.message || 'Failed to fetch weather data');
      setLoading(false);
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    console.log('App mounted, fetching weather...');
    fetchWeatherData(currentCity);
  }, []);

  const handleSearch = (city) => {
    fetchWeatherData(city);
  };

  return (
    <div className={styles.app}>
      <Navbar isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />
      <main className={styles.mainContent}>
        <Hero onSearch={handleSearch} recentCities={recentCities} />
        <CurrentWeather weatherData={currentWeather} loading={loading} error={error} />
        <Forecast forecastData={forecastData} loading={loading} error={error} />
        <WeatherHighlights weatherData={currentWeather} loading={loading} error={error} />
        <AirConditions weatherData={currentWeather} loading={loading} error={error} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
