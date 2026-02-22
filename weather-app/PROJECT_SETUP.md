# WeatherHub - Professional Weather Dashboard

A modern, portfolio-level weather application built with **React** and **Vite**. Features real-time weather data, beautiful UI with dark/light mode toggle, and responsive design.

## 🌟 Features

### Core Components
- **Navbar**: Logo, app title, and dark/light mode toggle
- **Hero Section**: City search with smooth animations and recent search history
- **Current Weather Card**: Large display of temperature, condition, and key metrics
- **5-Day Forecast**: Horizontal scrollable forecast cards with weather icons
- **Weather Highlights**: Detailed metrics (humidity, wind speed, pressure, visibility, etc.)
- **Air Conditions**: Sunrise, sunset, UV index, dew point, wind gust, and sea level
- **Footer**: Links, credits, and social media placeholders

### Advanced Features
- 🌓 **Dark/Light Mode Toggle**: Smooth theme switching with CSS variables
- 🔄 **Responsive Design**: Mobile, tablet, and desktop optimized
- ✨ **Smooth Animations**: Subtle hover effects and loading animations
- 💾 **Search History**: Recent cities saved in localStorage
- 📱 **Mobile-First**: Built with mobile users in mind
- 🎨 **Glassmorphism Design**: Modern card-based UI with backdrop blur effects
- ⚡ **Fast Loading**: Powered by Vite for lightning-fast dev experience

## 🛠️ Tech Stack

- **React 19** - UI library with functional components and hooks
- **Vite** - Next-generation build tool for fast development
- **CSS Modules** - Scoped styling with CSS variables for theming
- **OpenWeatherMap API** - Real-time weather data
- **LocalStorage** - Persistent state management

## 📋 Project Structure

```
weather-app/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.module.css
│   │   ├── CurrentWeather/
│   │   │   ├── CurrentWeather.jsx
│   │   │   └── CurrentWeather.module.css
│   │   ├── Forecast/
│   │   │   ├── Forecast.jsx
│   │   │   └── Forecast.module.css
│   │   ├── WeatherHighlights/
│   │   │   ├── WeatherHighlights.jsx
│   │   │   └── WeatherHighlights.module.css
│   │   ├── AirConditions/
│   │   │   ├── AirConditions.jsx
│   │   │   └── AirConditions.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.module.css
│   │   └── LoadingSkeleton/
│   │       ├── LoadingSkeleton.jsx
│   │       └── LoadingSkeleton.module.css
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── api.js
│   │   └── dateFormatter.js
│   ├── styles/
│   ├── App.jsx
│   ├── App.module.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get Your OpenWeatherMap API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Create an API key (free tier available)

4. **Add Your API Key**
   - Open `src/utils/api.js`
   - Replace the placeholder API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

Build the app:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🎨 Customization

### Changing Colors and Theme

Edit `src/index.css` to modify the CSS variables:

```css
:root {
  --primary-color: #3b82f6;      /* Main accent color */
  --accent-color: #10b981;       /* Secondary accent color */
  /* ... more variables ... */
}
```

### Adding More Cities to Default Search

Edit `src/App.jsx` and change the initial city:

```javascript
const [currentCity, setCurrentCity] = useState('Your City Name');
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🔑 API Reference

The app uses the **OpenWeatherMap API**:

- **Current Weather**: `/weather`
- **5-Day Forecast**: `/forecast`

All requests use metric units (Celsius, m/s) for consistency.

## 🎯 Usage Tips

1. **Search for Cities**: Type any city name in the search bar
2. **View Recent Cities**: Click on recent searches for quick access
3. **Toggle Theme**: Use the sun/moon icon in the navbar
4. **Mobile Friendly**: All features are optimized for mobile devices
5. **Responsive Scrolling**: Forecast cards scroll smoothly on all devices

## 🔒 Security Notes

- The API key is hardcoded in the source. For production:
  - Store the API key in environment variables (`.env` file)
  - Set up a backend proxy to hide the API key
  - Implement rate limiting and CORS protection

Example with environment variables:
```bash
# .env
VITE_OPENWEATHERMAP_API_KEY=your_api_key_here
```

Then use in code:
```javascript
const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY;
```

## 🚨 Troubleshooting

### "City not found" Error
- Ensure you're using the correct city name (e.g., "New York", "San Francisco")
- The API is case-insensitive but requires correct spelling

### No Weather Data Showing
- Verify your OpenWeatherMap API key is valid
- Check your API quota (free tier has limits)
- Check browser console for error messages

### Styling Not Applied
- Clear browser cache (Ctrl+Shift+Del or Cmd+Shift+Del)
- Restart the development server
- Ensure CSS modules are being imported correctly

## 📊 Component Communication

```
App (main state)
├── Navbar (receives: isDarkMode, onToggleDarkMode)
├── Hero (receives: onSearch, recentCities)
├── CurrentWeather (receives: weatherData, loading, error)
├── Forecast (receives: forecastData, loading, error)
├── WeatherHighlights (receives: weatherData, loading, error)
├── AirConditions (receives: weatherData, loading, error)
└── Footer (static)
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [CSS Modules](https://www.w3schools.com/css/css_modules.asp)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Web APIs - Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 📝 Future Enhancements

- [ ] Multiple weather providers (fallback API)
- [ ] Weather alerts and notifications
- [ ] Hourly forecast view
- [ ] Air quality index integration
- [ ] UV index and sun exposure warnings
- [ ] Wind direction visualization
- [ ] Precipitation probability
- [ ] Weather comparisons between cities
- [ ] Favorites/bookmarked cities
- [ ] Social sharing features

## 📄 License

This project is open source and available under the MIT License.

## 💝 Credits

- **Weather Data**: [OpenWeatherMap](https://openweathermap.org)
- **Icons**: Emojis (Unicode standard)
- **Build Tool**: [Vite](https://vitejs.dev)
- **UI Framework**: [React](https://react.dev)

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## ✉️ Contact & Support

For questions or support:
- Check the troubleshooting section above
- Review component comments for implementation details
- Check browser console for error messages

---

**Built with ❤️ by a React Developer**

Ready to showcase this to employers? Deploy it on:
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)
