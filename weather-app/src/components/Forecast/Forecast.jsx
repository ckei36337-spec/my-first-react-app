import { getWeatherIconUrl } from '../../utils/api';
import styles from './Forecast.module.css';

/**
 * Forecast Component
 * Displays 5-day forecast as horizontal scrollable cards
 */
const Forecast = ({ forecastData, loading, error }) => {
  if (loading) {
    return (
      <section className={styles.forecast}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>5-Day Forecast</h2>
          <p className={styles.loadingText}>Loading forecast...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.forecast}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>5-Day Forecast</h2>
          <p className={styles.errorText}>{error}</p>
        </div>
      </section>
    );
  }

  if (!forecastData || forecastData.length === 0) {
    return null;
  }

  return (
    <section className={styles.forecast}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>5-Day Forecast</h2>

        <div className={styles.cardsWrapper}>
          <div className={styles.cardsContainer}>
            {forecastData.map((day, index) => (
              <div key={index} className={styles.forecastCard}>
                <p className={styles.date}>{day.date}</p>

                <img
                  src={getWeatherIconUrl(day.icon)}
                  alt={day.description}
                  className={styles.icon}
                />

                <p className={styles.condition}>{day.description}</p>

                <div className={styles.tempRange}>
                  <span className={styles.tempHigh}>
                    {Math.round(day.temp_max)}°
                  </span>
                  <span className={styles.tempLow}>
                    {Math.round(day.temp_min)}°
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Forecast;
