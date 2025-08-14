import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  Alert 
} from 'react-native';
import { Search, MapPin, Loader } from 'lucide-react-native';
import * as Location from 'expo-location';
import { LocationCoords } from '@/types/weather';

interface LocationInputProps {
  onLocationSubmit: (location: string) => void;
  onGPSLocation: (coords: LocationCoords) => void;
  loading: boolean;
}

export default function LocationInput({ onLocationSubmit, onGPSLocation, loading }: LocationInputProps) {
  const [searchText, setSearchText] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleSearch = () => {
    if (searchText.trim()) {
      onLocationSubmit(searchText.trim());
    }
  };

  const handleGPSLocation = async () => {
    setGpsLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Location permission is required to get your current weather.',
          [{ text: 'OK' }]
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      onGPSLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      Alert.alert(
        'Location Error',
        'Unable to get your current location. Please try again or search manually.',
        [{ text: 'OK' }]
      );
    } finally {
      setGpsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter city name..."
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          editable={!loading}
        />
        <TouchableOpacity
          style={[styles.searchButton, loading && styles.disabledButton]}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <Loader size={20} color="#FFFFFF" />
          ) : (
            <Search size={20} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.gpsButton, (loading || gpsLoading) && styles.disabledButton]}
        onPress={handleGPSLocation}
        disabled={loading || gpsLoading}
      >
        {gpsLoading ? (
          <Loader size={20} color="#3B82F6" />
        ) : (
          <MapPin size={20} color="#3B82F6" />
        )}
        <Text style={styles.gpsButtonText}>
          {gpsLoading ? 'Getting location...' : 'Use my location'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  textInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  searchButton: {
    width: 48,
    height: 48,
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  gpsButtonText: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },
});