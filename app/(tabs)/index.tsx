import React, { useState, useCallback } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  Text,
  SafeAreaView,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { WeatherService } from '@/services/weatherService';
import { ClothingService } from '@/services/clothingService';
import { WeatherData, ClothingRecommendation, LocationCoords } from '@/types/weather';
import LocationInput from '@/components/LocationInput';
import WeatherCard from '@/components/WeatherCard';
import ClothingRecommendations from '@/components/ClothingRecommendations';
import ErrorMessage from '@/components/ErrorMessage';

export default function WeatherTab() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [recommendations, setRecommendations] = useState<ClothingRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when weather tab is focused (clicked)
  useFocusEffect(
    useCallback(() => {
      // Reset to initial state when tab is focused
      setWeather(null);
      setRecommendations([]);
      setError(null);
      setLoading(false);
    }, [])
  );

  const handleLocationSubmit = async (location: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await WeatherService.getWeatherByCity(location);
      const clothingRecommendations = ClothingService.getRecommendations(weatherData);
      
      setWeather(weatherData);
      setRecommendations(clothingRecommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setWeather(null);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleGPSLocation = async (coords: LocationCoords) => {
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await WeatherService.getWeatherByCoords(coords);
      const clothingRecommendations = ClothingService.getRecommendations(weatherData);
      
      setWeather(weatherData);
      setRecommendations(clothingRecommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get weather for your location');
      setWeather(null);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  const retryLastRequest = () => {
    if (weather) {
      handleLocationSubmit(weather.location);
    }
  };

  return (
    <LinearGradient
      colors={['#A1C4FD', '#C2E9FB']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>KoiCast</Text>
          <Text style={styles.subtitle}>Get weather updates and clothing suggestions</Text>
        </View>

        <LocationInput
          onLocationSubmit={handleLocationSubmit}
          onGPSLocation={handleGPSLocation}
          loading={loading}
        />

        {error ? (
          <ErrorMessage message={error} onRetry={retryLastRequest} />
        ) : weather ? (
          <View>
            <WeatherCard weather={weather} />
            {recommendations.length > 0 && (
              <ClothingRecommendations recommendations={recommendations} />
            )}
          </View>
                ) : (
          <View style={styles.placeholder}>
            <View style={styles.outfitBox}>
            <Image 
              source={require('./koi.jpg')}
              style={styles.tshirtImage}
              resizeMode="cover"
            />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.headline}>
                Your perfect look starts with the weather
              </Text>
              <Text style={styles.subtext}>
                Enter your location to see today's fit
              </Text>
            </View>
          </View>
        )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    minHeight: 400,
  },
  outfitBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    width: '100%',
    maxWidth: 350,
    aspectRatio: 1,
    overflow: 'hidden',
  },
  tshirtImage: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headline: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 28,
  },
  subtext: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});