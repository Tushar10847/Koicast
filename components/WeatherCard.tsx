import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye,
  MapPin 
} from 'lucide-react-native';
import { WeatherData } from '@/types/weather';

interface WeatherCardProps {
  weather: WeatherData;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  const getGradientColors = (condition: string) => {
    const cond = condition.toLowerCase();
    if (cond.includes('clear')) {
      return ['#FFD700', '#FFA500'];
    } else if (cond.includes('cloud')) {
      return ['#87CEEB', '#4682B4'];
    } else if (cond.includes('rain')) {
      return ['#4682B4', '#2F4F4F'];
    } else if (cond.includes('snow')) {
      return ['#F0F8FF', '#B0E0E6'];
    }
    return ['#87CEEB', '#4682B4'];
  };

  return (
    <LinearGradient
      colors={getGradientColors(weather.condition)}
      style={styles.card}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <MapPin size={20} color="#FFFFFF" />
          <Text style={styles.location}>
            {weather.location}, {weather.country}
          </Text>
        </View>
      </View>
      
      <View style={styles.mainInfo}>
        <Text style={styles.temperature}>{weather.temperature}°C</Text>
        <Text style={styles.condition}>{weather.condition}</Text>
        <Text style={styles.description}>{weather.description}</Text>
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Thermometer size={16} color="#FFFFFF" />
          <Text style={styles.detailText}>Feels like {weather.feelsLike}°C</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Droplets size={16} color="#FFFFFF" />
          <Text style={styles.detailText}>Humidity {weather.humidity}%</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Wind size={16} color="#FFFFFF" />
          <Text style={styles.detailText}>Wind {weather.windSpeed} km/h</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 24,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  location: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  mainInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  temperature: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  condition: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: -8,
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 16,
    color: '#F0F8FF',
    marginTop: 4,
    textTransform: 'capitalize',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 16,
  },
  detailItem: {
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
});