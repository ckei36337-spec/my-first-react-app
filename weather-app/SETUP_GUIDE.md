# Weather App Configuration & Implementation Guide

## Quick Start Checklist

- [ ] Install dependencies: `npm install`
- [ ] Get OpenWeatherMap API key
- [ ] Update API key in `src/utils/api.js`
- [ ] Run dev server: `npm run dev`
- [ ] Test all features work

## Setting Up OpenWeatherMap API

### Step 1: Get Your API Key

1. Go to https://openweathermap.org/api
2. Click "Sign Up" and create a free account
3. Navigate to your API keys section
4. Copy your API key

### Step 2: Add API Key to Project

Open `src/utils/api.js` and find this line:

```javascript
const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'; // Replace with your actual API key
```

Replace with your actual key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Component Overview

### 1. Navbar Component
- Location: `src/components/Navbar/Navbar.jsx`
- Displays app title and dark/light mode toggle
- Sticky positioning for easy access

### 2. Hero Component
- Location: `src/components/Hero/Hero.jsx`
- Search bar with city lookup
- Shows recent search history
- Smooth animations on focus

### 3. CurrentWeather Component
- Location: `src/components/CurrentWeather/CurrentWeather.jsx`
- Displays current temperature and conditions
- Shows high/low, humidity, and wind speed
- Weather icon animation

### 4. Forecast Component
- Location: `src/components/Forecast/Forecast.jsx`
- Horizontal scrollable 5-day forecast
- Shows max/min temperatures and icons
- Responsive grid layout

### 5. WeatherHighlights Component
- Location: `src/components/WeatherHighlights/WeatherHighlights.jsx`
- Displays 6 key weather metrics
- Visual progress bars for values
- Animated card entries

### 6. AirConditions Component
- Location: `src/components/AirConditions/AirConditions.jsx`
- Sunrise/sunset times
- UV index, dew point, wind gust
- Sea level pressure

### 7. Footer Component
- Location: `src/components/Footer/Footer.jsx`
- Links and resources
- Social media placeholders
- Copyright information

## Hooks & Utilities

### useLocalStorage Hook
- **Location**: `src/hooks/useLocalStorage.js`
- Persists state to browser localStorage
- Used for recent cities and theme preference
- Handles errors gracefully

### API Utilities
- **Location**: `src/utils/api.js`
- `fetchCurrentWeather()` - Get current weather
- `fetchForecast()` - Get 5-day forecast
- `parseForecastData()` - Process forecast data
- `getWeatherIconUrl()` - Get weather condition icons

### Date Formatter
- **Location**: `src/utils/dateFormatter.js`
- `formatDate()` - Convert Unix timestamps
- `getCurrentDayName()` - Get current day name
- `getCurrentDate()` - Get formatted current date

## Customization Examples

### Change Primary Color

Edit `src/index.css`:

```css
:root {
  --primary-color: #3b82f6; /* Change this */
  --accent-color: #10b981;
}
```

### Change Default City

Edit `src/App.jsx`:

```javascript
const [currentCity, setCurrentCity] = useState('Lagos'); // Change from 'Harare'
```

### Increase Recent Cities Limit

Edit `src/App.jsx` in the `handleSearch` function:

```javascript
return [city, ...filtered].slice(0, 20); // Changed from 10 to 20
```

## Dark/Light Mode Implementation

The app uses CSS custom properties for theme switching:

```css
[data-theme='light'] {
  --bg-primary: var(--bg-primary-light);
  /* ... other light mode colors ... */
}
```

Toggle is handled in App.jsx:

```javascript
document.documentElement.setAttribute(
  'data-theme',
  isDarkMode ? 'dark' : 'light'
);
```

## Error Handling

The app handles three main error states:

1. **Network Errors**: API unreachable or city not found
   - Displays error message in CurrentWeather component
   - Suggests checking city name spelling

2. **Parsing Errors**: Malformed API response
   - Caught in try-catch blocks
   - Logged to console

3. **LocalStorage Errors**: Storage quota exceeded
   - Gracefully falls back to initial values
   - Logged to console without breaking the app

## Testing the App

### Test Case 1: Basic Search
1. Load the app (should show Harare weather)
2. Search for "Cairo"
3. Verify all sections update
4. Check recent cities shows "Cairo"

### Test Case 2: Dark/Light Mode
1. Click theme toggle in navbar
2. Verify all colors change appropriately
3. Refresh page - theme should persist

### Test Case 3: Recent Cities
1. Search for 3 different cities
2. Click search bar
3. Verify recent cities appear
4. Click a recent city
5. Verify weather data updates

### Test Case 4: Responsive Design
1. Open DevTools (F12)
2. Toggle device toolbar
3. Test on mobile, tablet, desktop sizes
4. Verify all content is readable

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Add environment variable: `VITE_OPENWEATHERMAP_API_KEY`
4. Deploy

### Deploy to Netlify

1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable
6. Deploy

### Deploy to GitHub Pages

1. Update `vite.config.js`:

```javascript
export default {
  base: '/weather-app/',
}
```

2. Run: `npm run build`
3. Push `dist` folder to `gh-pages` branch

## Performance Tips

1. **Lazy Load Images**: Weather icons load on demand
2. **Debounce Search**: Consider debouncing rapid city searches
3. **Cache API Responses**: Could add caching layer
4. **Code Splitting**: Components are isolated modules
5. **CSS Optimization**: Modules prevent style conflicts

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Modern ES6+ features are used throughout. For older browser support, additional transpilation may be needed.

## Troubleshooting Guide

### Issue: "Failed to fetch weather data"

**Solution:**
1. Verify API key is correct in `src/utils/api.js`
2. Check OpenWeatherMap API status
3. Verify city name is spelled correctly
4. Check browser console for specific error

### Issue: Styles not loading

**Solution:**
1. Clear browser cache
2. Restart dev server: `npm run dev`
3. Check CSS modules are imported: `import styles from './Component.module.css'`
4. Verify CSS file exists in same directory

### Issue: Recent cities not saving

**Solution:**
1. Check localStorage is enabled in browser
2. Verify no errors in console
3. Check browser storage quota isn't exceeded
4. Try clearing browser data and reload

### Issue: Theme toggle not working

**Solution:**
1. Verify `data-theme` attribute is set on root div
2. Check CSS variables are defined in `:root`
3. Look for conflicting CSS rules
4. Check browser console for errors

## Production Checklist

- [ ] API key in environment variables
- [ ] Error handling tested
- [ ] Mobile responsiveness verified
- [ ] All features working on target devices
- [ ] Performance optimized
- [ ] Bundle size checked
- [ ] Analytics/monitoring setup (optional)
- [ ] SEO meta tags added (optional)
- [ ] Security headers configured (backend)
- [ ] HTTPS enabled

## Next Steps After Setup

1. Customize colors and branding
2. Add more cities to default searches
3. Implement additional features
4. Test across different devices
5. Deploy to production
6. Share with employers/portfolio
7. Gather user feedback
8. Continuously improve UI/UX

---

**Happy coding! 🚀**
