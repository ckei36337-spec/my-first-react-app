import styles from './Footer.module.css';

/**
 * Footer Component
 * Displays footer with links and credits
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Content */}
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.heading}>WeatherHub</h3>
            <p className={styles.description}>
              A modern, professional weather dashboard built with React and Vite.
              Get accurate weather forecasts for any location worldwide.
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.subheading}>Quick Links</h4>
            <ul className={styles.links}>
              <li>
                <a href="#home" className={styles.link}>
                  Home
                </a>
              </li>
              <li>
                <a href="#weather" className={styles.link}>
                  Weather
                </a>
              </li>
              <li>
                <a href="#forecast" className={styles.link}>
                  Forecast
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.subheading}>Resources</h4>
            <ul className={styles.links}>
              <li>
                <a
                  href="https://openweathermap.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  OpenWeatherMap API
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  React Docs
                </a>
              </li>
              <li>
                <a
                  href="https://vitejs.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Vite
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.subheading}>Connect</h4>
            <div className={styles.socials}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57C20.565 21.795 24 17.31 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.002 1.42-.103.249-.129.597-.129.946v5.439h-3.554s.05-8.807 0-9.726h3.554v1.375c.427-.659 1.191-1.597 2.898-1.597 2.117 0 3.704 1.384 3.704 4.362v5.586zM5.337 8.855c-1.144 0-1.915-.761-1.915-1.712 0-.951.77-1.712 1.96-1.712 1.188 0 1.914.761 1.932 1.712 0 .951-.744 1.712-1.977 1.712zm1.581 11.597H3.715V9.582h3.203v10.87zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="Twitter"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 002.856-3.25c-1.012.562-2.116.96-3.276 1.15 1.226-.748 2.173-1.961 2.617-3.375-1.15.686-2.423 1.18-3.776 1.44-1.083-1.207-2.623-1.96-4.313-1.96-3.265 0-5.914 2.604-5.914 5.82 0 .456.053.902.16 1.337-4.914-.244-9.268-2.586-12.188-6.149-.51.876-.81 1.894-.81 2.98 0 2.02 1.03 3.802 2.59 4.85-.957-.03-1.856-.293-2.644-.73v.074c0 2.82 2.002 5.167 4.66 5.702-.488.133-.998.2-1.525.2-.374 0-.738-.037-1.094-.107.738 2.3 2.883 3.975 5.42 4.026-1.988 1.556-4.494 2.482-7.215 2.482-.468 0-.93-.034-1.385-.102 2.59 1.66 5.664 2.63 8.962 2.63 10.754 0 16.61-8.904 16.61-16.61 0-.253-.009-.505-.024-.756 1.14-.82 2.13-1.846 2.914-3.017z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider}></div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} WeatherHub. All rights reserved.
          </p>
          <p className={styles.credit}>
            Built with <span className={styles.heart}>❤️</span> using React & Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
