export type TemperatureUnit = 'C' | 'F';
export type AppLanguage = 'th' | 'en';

export type WeatherConditionKind =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm';

export type AmbientThemeKey =
  | 'sunny-day'
  | 'golden-hour'
  | 'cloudy-day'
  | 'rainy'
  | 'storm'
  | 'snow'
  | 'clear-night'
  | 'cloudy-night';

export interface CityLocation {
  id: string;
  name: string;
  nameTh?: string;
  admin1?: string;
  admin1Th?: string;
  country: string;
  countryTh?: string;
  countryCode?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface CurrentWeatherData {
  temperatureC: number;
  feelsLikeC: number;
  humidity: number;
  weatherCode: number;
  isDay: boolean;
  windSpeedKmh: number;
  windDirectionDeg: number;
  windGustsKmh: number;
  precipitationMm: number;
  cloudCover: number;
  pressureHpa: number;
  uvIndex: number;
  visibilityMeters: number;
  timeIso: string;
}

export interface HourlyForecastItem {
  timeIso: string;
  temperatureC: number;
  precipitationProbability: number;
  weatherCode: number;
  isDay: boolean;
  uvIndex: number;
  visibilityMeters: number;
}

export interface DailyForecastItem {
  dateIso: string;
  weatherCode: number;
  tempMaxC: number;
  tempMinC: number;
  sunriseIso: string;
  sunsetIso: string;
  uvIndexMax: number;
  precipitationProbabilityMax: number;
}

export interface AirQualityData {
  usAqi: number;
  europeanAqi: number;
  pm25: number;
  pm10: number;
  ozone: number;
  nitrogenDioxide: number;
}

export interface WeatherBundle {
  location: CityLocation;
  timezone: string;
  utcOffsetSeconds: number;
  current: CurrentWeatherData;
  hourly: HourlyForecastItem[];
  daily: DailyForecastItem[];
  airQuality: AirQualityData;
  fetchedAt: number;
  isFallback?: boolean;
}

export interface UserPreferences {
  unit: TemperatureUnit;
  language: AppLanguage;
  lastLocation: CityLocation;
  savedLocations: CityLocation[];
}
