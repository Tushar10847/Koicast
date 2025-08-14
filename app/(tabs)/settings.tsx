import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';
import { 
  Settings as SettingsIcon, 
  Info, 
  ExternalLink, 
  Thermometer,
  Shield
} from 'lucide-react-native';

export default function SettingsTab() {
  const handleOpenWeatherAPI = () => {
    Linking.openURL('https://openweathermap.org/api');
  };

  const handleAbout = () => {
    // Could open a modal or navigate to about screen
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <SettingsIcon size={32} color="#3B82F6" />
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Configure your weather app preferences</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>API Configuration</Text>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Thermometer size={24} color="#F59E0B" />
              <Text style={styles.cardTitle}>Weather API Key</Text>
            </View>
            <Text style={styles.cardDescription}>
              To use this app, you need to get a free API key from OpenWeatherMap and replace 
              'your_openweather_api_key_here' in the weatherService.ts file.
            </Text>
            <TouchableOpacity style={styles.linkButton} onPress={handleOpenWeatherAPI}>
              <ExternalLink size={16} color="#3B82F6" />
              <Text style={styles.linkText}>Get API Key</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Info size={24} color="#3B82F6" />
              <Text style={styles.cardTitle}>About Weather & Style</Text>
            </View>
            <Text style={styles.cardDescription}>
              This app provides real-time weather information and intelligent clothing 
              recommendations based on current weather conditions, temperature, and forecasts.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Shield size={24} color="#10B981" />
              <Text style={styles.cardTitle}>Privacy & Permissions</Text>
            </View>
            <Text style={styles.cardDescription}>
              Location permission is only used to get weather data for your current location. 
              No location data is stored or shared with third parties.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
          <Text style={styles.copyright}>Built with React Native & Expo</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
  },
  linkText: {
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  version: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  copyright: {
    fontSize: 12,
    color: '#D1D5DB',
  },
});