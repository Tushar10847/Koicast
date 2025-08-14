# Weather & Clothing Suggestions App

A beautiful, cross-platform mobile application built with React Native and Expo that provides real-time weather information and intelligent clothing recommendations.

## Features

- **Location Search**: Search for weather by city name or use GPS for current location
- **Real-time Weather Data**: Get current temperature, humidity, wind speed, and conditions
- **Smart Clothing Recommendations**: AI-powered suggestions based on weather conditions
- **Beautiful UI**: Modern design with weather-appropriate gradients and animations
- **Cross-platform**: Works on iOS, Android, and Web
- **Error Handling**: Comprehensive error handling for API failures and location issues

## Setup Instructions

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)

### Installation

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Get OpenWeatherMap API Key**:
   - Go to [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

3. **Configure API Key**:
   - Open `services/weatherService.ts`
   - Replace `'your_openweather_api_key_here'` with your actual API key:
   ```typescript
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Run the application**:
   ```bash
   npm run dev
   ```

### Development

- **iOS**: Press `i` in the terminal or scan QR code with Camera app
- **Android**: Press `a` in the terminal or scan QR code with Expo Go app
- **Web**: Press `w` in the terminal or open the localhost URL

## API Configuration

This app uses the OpenWeatherMap API for weather data. You'll need to:

1. Create a free account at [openweathermap.org](https://openweathermap.org/api)
2. Get your API key
3. Replace the placeholder in `services/weatherService.ts`

**Note**: The free tier includes 1,000 calls per day, which is sufficient for personal use.

## Architecture

### Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Main weather screen
│   │   ├── settings.tsx       # Settings and configuration
│   │   └── _layout.tsx        # Tab navigation layout
│   ├── _layout.tsx            # Root layout
│   └── +not-found.tsx         # 404 screen
├── components/
│   ├── WeatherCard.tsx        # Weather display component
│   ├── ClothingRecommendations.tsx # Clothing suggestions
│   ├── LocationInput.tsx      # Location search and GPS
│   └── ErrorMessage.tsx       # Error handling component
├── services/
│   ├── weatherService.ts      # Weather API integration
│   └── clothingService.ts     # Clothing recommendation logic
└── types/
    └── weather.ts             # TypeScript type definitions
```

### Key Components

- **WeatherService**: Handles API calls to OpenWeatherMap
- **ClothingService**: Generates clothing recommendations based on weather data
- **LocationInput**: Manages location search and GPS functionality
- **WeatherCard**: Displays weather information with dynamic gradients
- **ClothingRecommendations**: Shows personalized clothing suggestions

## Clothing Recommendation Logic

The app provides intelligent clothing suggestions based on:

- **Temperature ranges**: Different recommendations for cold, mild, warm, and hot weather
- **Weather conditions**: Special recommendations for rain, snow, and sunny conditions  
- **Wind speed**: Additional protection for windy conditions
- **Humidity and feels-like temperature**: Adjusts recommendations for comfort

### Temperature Guidelines

- **Below 0°C**: Heavy winter gear (coats, gloves, boots)
- **0-10°C**: Cold weather clothing (jackets, warm layers)
- **10-15°C**: Cool weather gear (light jackets, sweaters)
- **15-20°C**: Mild weather clothing (comfortable layers)
- **20-25°C**: Warm weather attire (t-shirts, light pants)
- **Above 25°C**: Hot weather clothing (shorts, tank tops, sun protection)

## Customization

### Adding New Weather Conditions

To add support for new weather conditions, modify `services/clothingService.ts`:

```typescript
// Add new condition in getRecommendations method
if (condition.includes('your_condition')) {
  recommendations.push({
    category: 'Your Category',
    items: ['Item 1', 'Item 2'],
    reason: 'Your reason',
    icon: '🌟'
  });
}
```

### Customizing UI Colors

Weather gradients can be customized in `components/WeatherCard.tsx`:

```typescript
const getGradientColors = (condition: string) => {
  // Add your custom color combinations
  if (condition === 'your_condition') {
    return ['#COLOR1', '#COLOR2'];
  }
  // ... existing conditions
};
```

## Deployment

### Building for Production

For iOS/Android:
```bash
eas build --platform all
```

For web:
```bash
npm run build:web
```

### Environment Variables

For production deployment, consider using environment variables for the API key:

```typescript
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY || 'fallback_key';
```

## Troubleshooting

### Common Issues

1. **Location not working**: Check device permissions and GPS settings
2. **API errors**: Verify your API key is correct and has quota remaining
3. **Network errors**: Check internet connection and firewall settings

### Error Messages

The app provides user-friendly error messages for:
- Invalid location names
- Network connectivity issues
- API quota exceeded
- GPS permission denied

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Check the troubleshooting section above
- Review OpenWeatherMap API documentation
- Check Expo documentation for React Native issues

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons by [Lucide React Native](https://lucide.dev/)
- Built with [Expo](https://expo.dev/) and [React Native](https://reactnative.dev/)