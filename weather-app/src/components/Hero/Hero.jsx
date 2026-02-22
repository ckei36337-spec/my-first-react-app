import { useState } from 'react';
import styles from './Hero.module.css';

/**
 * Hero/Search Component
 * Displays search bar with smooth animations and search history
 */
const Hero = ({ onSearch, recentCities = [] }) => {
  const [searchInput, setSearchInput] = useState('');
  const [showRecentCities, setShowRecentCities] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
      setSearchInput('');
      setShowRecentCities(false);
    }
  };

  const handleRecentCityClick = (city) => {
    onSearch(city);
    setSearchInput('');
    setShowRecentCities(false);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            Discover the Weather <span className={styles.highlight}>Anywhere</span>
          </h2>
          <p className={styles.subheading}>
            Get real-time weather updates and forecasts for any location
          </p>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className={styles.searchForm}>
            <div className={styles.searchInput}>
              <span className={styles.icon}>🔍</span>
              <input
                type="text"
                placeholder="Search for a city..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onFocus={() => recentCities.length > 0 && setShowRecentCities(true)}
                className={styles.input}
              />
              {searchInput && (
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={() => setSearchInput('')}
                >
                  ✕
                </button>
              )}
            </div>
            <button type="submit" className={styles.searchBtn}>
              Search
            </button>
          </form>

          {/* Recent Cities Dropdown */}
          {showRecentCities && recentCities.length > 0 && (
            <div className={styles.recentCities}>
              <p className={styles.recentTitle}>Recent Searches</p>
              <div className={styles.citiesList}>
                {recentCities.slice(0, 5).map((city, index) => (
                  <button
                    key={index}
                    className={styles.cityItem}
                    onClick={() => handleRecentCityClick(city)}
                  >
                    <span>📍</span> {city}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
