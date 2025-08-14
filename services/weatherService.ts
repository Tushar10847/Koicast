import { WeatherData, LocationCoords } from '@/types/weather';

const API_KEY = '61d7ac8f0a8c7beeb502b370fbb33fcb';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export class WeatherService {
  static async getWeatherByCity(city: string): Promise<WeatherData> {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Location not found. Please check the city name.');
        }
        if (response.status === 401) {
          throw new Error('API key error. Please check your configuration.');
        }
        throw new Error(`Weather service error: ${response.status}`);
      }
      
      const data = await response.json();
      return this.parseWeatherData(data);
    } catch (error) {
      console.error('Weather API Error:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error. Please check your connection.');
    }
  }
  
  static async getWeatherByCoords(coords: LocationCoords): Promise<WeatherData> {
    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('API key error. Please check your configuration.');
        }
        throw new Error(`Weather service error: ${response.status}`);
      }
      
      const data = await response.json();
      return this.parseWeatherData(data);
    } catch (error) {
      console.error('Weather API Error:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to get weather for your location.');
    }
  }
  
  private static parseWeatherData(data: any): WeatherData {
    try {
      return {
        location: data.name || 'Unknown Location',
        country: data.sys?.country || '',
        temperature: Math.round(data.main?.temp || 0),
        feelsLike: Math.round(data.main?.feels_like || 0),
        condition: data.weather?.[0]?.main || 'Unknown',
        description: data.weather?.[0]?.description || 'No description',
        humidity: data.main?.humidity || 0,
        windSpeed: Math.round((data.wind?.speed || 0) * 3.6), // Convert m/s to km/h
        icon: data.weather?.[0]?.icon || '01d',
      };
    } catch (error) {
      console.error('Error parsing weather data:', error);
      throw new Error('Invalid weather data received');
    }
  }
}