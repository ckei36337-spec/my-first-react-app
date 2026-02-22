import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

/**
 * Navbar Component
 * Displays app header with logo, title, and dark/light mode toggle
 */
const Navbar = ({ isDarkMode, onToggleDarkMode }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo and Title */}
        <div className={styles.logoSection}>
          <div className={styles.logo}>☁️</div>
          <h1 className={styles.title}>WeatherHub</h1>
        </div>

        {/* Theme Toggle Button */}
        <button
          className={styles.themeToggle}
          onClick={onToggleDarkMode}
          aria-label="Toggle dark mode"
          title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
