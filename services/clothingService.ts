import { ClothingRecommendation, WeatherData } from '@/types/weather';

export class ClothingService {
  static getRecommendations(weather: WeatherData): ClothingRecommendation[] {
    const temp = weather.temperature;
    const condition = weather.condition.toLowerCase();
    const recommendations: ClothingRecommendation[] = [];
    
    // Base clothing recommendations based on temperature
    if (temp <= 0) {
      recommendations.push({
        category: 'Winter Essentials',
        items: [
          { name: 'Heavy winter coat', imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=200&h=200&fit=crop' },
          { name: 'Warm boots', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' },
          { name: 'Gloves', imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop' },
          { name: 'Scarf', imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop' },
          { name: 'Winter hat', imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop' }
        ],
        reason: 'Extremely cold weather requires full winter gear',
        icon: '🧥'
      });
    } else if (temp <= 10) {
      recommendations.push({
        category: 'Cold Weather',
        items: [
          { name: 'Jacket or coat', imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=200&fit=crop' },
          { name: 'Long pants', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
          { name: 'Closed shoes', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' },
          { name: 'Light sweater', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' }
        ],
        reason: 'Cold temperature needs warm layers',
        icon: '🧥'
      });
    } else if (temp <= 15) {
      recommendations.push({
        category: 'Cool Weather',
        items: [
          { name: 'Light jacket', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' },
          { name: 'Long pants', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
          { name: 'Sweater or hoodie', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' }
        ],
        reason: 'Cool temperature requires light layers',
        icon: '👔'
      });
    } else if (temp <= 20) {
      recommendations.push({
        category: 'Mild Weather',
        items: [
          { name: 'Light sweater', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' },
          { name: 'Jeans or pants', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop' },
          { name: 'Comfortable shoes', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' }
        ],
        reason: 'Mild temperature is perfect for comfortable clothing',
        icon: '👕'
      });
    } else if (temp <= 25) {
      recommendations.push({
        category: 'Warm Weather',
        items: [
          { name: 'T-shirt', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop' },
          { name: 'Light pants or shorts', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' },
          { name: 'Sneakers', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' }
        ],
        reason: 'Warm temperature allows for lighter clothing',
        icon: '👕'
      });
    } else {
      recommendations.push({
        category: 'Hot Weather',
        items: [
          { name: 'Shorts', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' },
          { name: 'Tank top or t-shirt', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop' },
          { name: 'Sandals', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' },
          { name: 'Sun hat', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' }
        ],
        reason: 'Hot weather requires breathable, light clothing',
        icon: '🩳'
      });
    }
    
    // Weather condition specific recommendations
    if (condition.includes('rain') || condition.includes('drizzle')) {
      recommendations.push({
        category: 'Rain Protection',
        items: [
          { name: 'Waterproof jacket', imageUrl: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=200&h=200&fit=crop' },
          { name: 'Umbrella', imageUrl: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=200&h=200&fit=crop' },
          { name: 'Water-resistant shoes', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' }
        ],
        reason: 'Rainy conditions require waterproof gear',
        icon: '🌧️'
      });
    }
    
    if (condition.includes('snow')) {
      recommendations.push({
        category: 'Snow Protection',
        items: [
          { name: 'Waterproof boots', imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop' },
          { name: 'Warm socks', imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop' },
          { name: 'Water-resistant outer layer', imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=200&h=200&fit=crop' }
        ],
        reason: 'Snowy conditions need extra protection',
        icon: '❄️'
      });
    }
    
    if (condition.includes('clear') && temp > 20) {
      recommendations.push({
        category: 'Sun Protection',
        items: [
          { name: 'Sunglasses', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' },
          { name: 'Sunscreen', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' },
          { name: 'Light-colored clothing', imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop' },
          { name: 'Hat', imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=200&h=200&fit=crop' }
        ],
        reason: 'Sunny weather requires sun protection',
        icon: '☀️'
      });
    }
    
    if (weather.windSpeed > 20) {
      recommendations.push({
        category: 'Wind Protection',
        items: [
          { name: 'Windbreaker', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' },
          { name: 'Secure hat or avoid loose items', imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop' }
        ],
        reason: 'Strong winds require wind-resistant clothing',
        icon: '💨'
      });
    }
    
    return recommendations;
  }
}