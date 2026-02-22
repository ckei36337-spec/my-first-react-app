import { getWeatherIconUrl } from '../../utils/api';
import { getCurrentDate } from '../../utils/dateFormatter';
import styles from './CurrentWeather.module.css';

/**
 * CurrentWeather Component
 * Displays current weather conditions with large icon and details
 */
const CurrentWeather = ({ weatherData, loading, error }) => {
  if (error) {
    return (
      <section className={styles.currentWeather}>
        <div className={styles.container}>
          <div className={styles.errorCard}>
            <p className={styles.errorTitle}>📍 Set Up Your City</p>
            <p className={styles.errorMessage}>Enter a city name in the search bar to get started!</p>
            <p className={styles.errorHint}>
              Try searching for cities like: Harare, Cape Town, Lagos, Nairobi, Cairo, or Johannesburg
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className={styles.currentWeather}>
        <div className={styles.skeletonCard}>
          <div className={styles.loadingSpinner}>Loading weather data...</div>
        </div>
      </section>
    );
  }

  if (!weatherData) {
    return null;
  }

  const { name, sys, main, weather, dt, wind } = weatherData;
  const currentDate = getCurrentDate();
  const iconUrl = getWeatherIconUrl(weather[0].icon);

  return (
    <section className={styles.currentWeather}>
      <div className={styles.container}>
        <div className={styles.card}>
          {/* Location and Date */}
          <div className={styles.header}>
            <div className={styles.location}>
              <h2 className={styles.cityName}>{name}</h2>
              <p className={styles.region}>
                {sys?.country && `${sys.country}`}
              </p>
            </div>
            <p className={styles.date}>{currentDate}</p>
          </div>

          {/* Weather Icon and Temperature */}
          <div className={styles.weatherDisplay}>
            <img
              src={iconUrl}
              alt={weather[0].description}
              className={styles.weatherIcon}
            />
            <div className={styles.temperature}>
              <span className={styles.temp}>{Math.round(main.temp)}°</span>
              <span className={styles.unit}>C</span>
            </div>
          </div>

          {/* Weather Description */}
          <div className={styles.description}>
            <p className={styles.condition}>{weather[0].main}</p>
            <p className={styles.feelsLike}>
              Feels like <strong>{Math.round(main.feels_like)}°C</strong>
            </p>
          </div>

          {/* Weather Details Grid */}
          <div className={styles.detailsGrid}>
            <div className={styles.detail}>
              <span className={styles.label}>High</span>
              <span className={styles.value}>{Math.round(main.temp_max)}°</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Low</span>
              <span className={styles.value}>{Math.round(main.temp_min)}°</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Humidity</span>
              <span className={styles.value}>{main.humidity}%</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.label}>Wind</span>
              <span className={styles.value}>{Math.round(wind.speed)} m/s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeather;
