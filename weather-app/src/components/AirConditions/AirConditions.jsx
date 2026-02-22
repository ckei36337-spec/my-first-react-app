import styles from './AirConditions.module.css';

/**
 * AirConditions Component
 * Displays additional air quality and weather details
 */
const AirConditions = ({ weatherData, loading, error }) => {
  if (loading || !weatherData) {
    return null;
  }

  const { main, wind, sys } = weatherData;
  const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const sunset = new Date(sys.sunset * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const conditions = [
    {
      label: 'Sunrise',
      value: sunrise,
      icon: '🌅',
      color: 'orange',
    },
    {
      label: 'Sunset',
      value: sunset,
      icon: '🌇',
      color: 'purple',
    },
    {
      label: 'UV Index',
      value: 'Moderate',
      icon: '☀️',
      color: 'yellow',
    },
    {
      label: 'Dew Point',
      value: `${Math.round(main.temp - (100 - main.humidity) / 5)}°C`,
      icon: '💧',
      color: 'blue',
    },
    {
      label: 'Wind Gust',
      value: `${Math.round(wind.gust ? wind.gust : wind.speed)} m/s`,
      icon: '🌪️',
      color: 'green',
    },
    {
      label: 'Sea Level',
      value: `${main.sea_level || main.pressure} mb`,
      icon: '🌊',
      color: 'cyan',
    },
  ];

  return (
    <section className={styles.airConditions}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Air Conditions & Extra Details</h2>

        <div className={styles.conditionsGrid}>
          {conditions.map((condition, index) => (
            <div
              key={index}
              className={styles.conditionCard}
              style={{
                animationDelay: `${0.08 * index}s`,
              }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>{condition.icon}</span>
                <p className={styles.label}>{condition.label}</p>
              </div>
              <p className={styles.value}>{condition.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AirConditions;
