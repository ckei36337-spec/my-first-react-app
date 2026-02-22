import styles from './WeatherHighlights.module.css';

/**
 * WeatherHighlights Component
 * Displays detailed weather metrics in a grid layout
 */
const WeatherHighlights = ({ weatherData, loading, error }) => {
  if (loading) {
    return (
      <section className={styles.highlights}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Weather Highlights</h2>
          <p className={styles.loadingText}>Loading highlights...</p>
        </div>
      </section>
    );
  }

  if (error || !weatherData) {
    return null;
  }

  const { main, wind, visibility, clouds } = weatherData;
  const pressure = main.pressure;
  const humidity = main.humidity;
  const feelsLike = main.feels_like;
  const windSpeed = wind.speed;
  const visibilityKm = (visibility / 1000).toFixed(1);
  const cloudiness = clouds.all;

  const highlights = [
    {
      title: 'Feels Like',
      value: `${Math.round(feelsLike)}°`,
      unit: 'C',
      icon: '🌡️',
      description: 'Apparent temperature',
    },
    {
      title: 'Humidity',
      value: humidity,
      unit: '%',
      icon: '💧',
      description: 'Moisture in air',
    },
    {
      title: 'Wind Speed',
      value: Math.round(windSpeed * 3.6),
      unit: 'km/h',
      icon: '💨',
      description: 'Current wind speed',
    },
    {
      title: 'Pressure',
      value: pressure,
      unit: 'mb',
      icon: '🔽',
      description: 'Atmospheric pressure',
    },
    {
      title: 'Visibility',
      value: visibilityKm,
      unit: 'km',
      icon: '👁️',
      description: 'Horizontal visibility',
    },
    {
      title: 'Cloudiness',
      value: cloudiness,
      unit: '%',
      icon: '☁️',
      description: 'Cloud coverage',
    },
  ];

  return (
    <section className={styles.highlights}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Weather Highlights</h2>

        <div className={styles.highlightsGrid}>
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className={styles.highlightCard}
              style={{
                animationDelay: `${0.1 * index}s`,
              }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{highlight.icon}</span>
                <h3 className={styles.title}>{highlight.title}</h3>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.value}>
                  <span className={styles.number}>{highlight.value}</span>
                  <span className={styles.unitText}>{highlight.unit}</span>
                </div>
                <p className={styles.description}>{highlight.description}</p>
              </div>

              {/* Visual indicator bar */}
              <div className={styles.progressBar}>
                <div
                  className={styles.progress}
                  style={{
                    width: `${Math.min((highlight.value / 100) * 100, 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeatherHighlights;
