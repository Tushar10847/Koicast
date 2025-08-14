export interface WeatherData {
  location: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface ClothingItem {
  name: string;
  imageUrl: string;
}

export interface ClothingRecommendation {
  category: string;
  items: ClothingItem[];
  reason: string;
  icon: string;
}

export interface LocationCoords {
  latitude: number;
  longitude: number;
}