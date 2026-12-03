import type {
  AirQualityData,
  AppLanguage,
  CityLocation,
  DailyForecastItem,
  HourlyForecastItem,
  WeatherBundle,
} from '../types/weather';
import { containsThai } from '../utils/i18n';
import { matchLocalDirectoryCities } from '../utils/weather';

const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_ENDPOINT = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search';

interface OpenMeteoForecastResponse {
  timezone: string;
  utc_offset_seconds: number;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    cloud_cover: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    wind_gusts_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
    is_day: number[];
    uv_index: number[];
    visibility: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
    precipitation_probability_max: number[];
  };
}

interface OpenMeteoAirQualityResponse {
  current?: {
    us_aqi?: number;
    european_aqi?: number;
    pm2_5?: number;
    pm10?: number;
    ozone?: number;
    nitrogen_dioxide?: number;
  };
}

interface OpenMeteoGeocodeResult {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  country_code?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs = 9000,
  signal?: AbortSignal,
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort, { once: true });

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

export async function searchCities(
  query: string,
  language: AppLanguage = 'th',
  signal?: AbortSignal,
): Promise<CityLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const localMatches = matchLocalDirectoryCities(trimmed);
  const queryLang: AppLanguage = containsThai(trimmed) || language === 'th' ? 'th' : 'en';

  const params = new URLSearchParams({
    name: trimmed,
    count: '8',
    language: queryLang,
    format: 'json',
  });

  let remoteMatches: CityLocation[] = [];
  try {
    const data = await fetchJsonWithTimeout<{ results?: OpenMeteoGeocodeResult[] }>(
      `${GEOCODING_ENDPOINT}?${params.toString()}`,
      7000,
      signal,
    );

    if (Array.isArray(data.results)) {
      remoteMatches = data.results.map((item) => {
        const isThaiResult = queryLang === 'th';
        return {
          id: `${item.id}-${item.latitude.toFixed(2)}-${item.longitude.toFixed(2)}`,
          name: item.name,
          nameTh: isThaiResult ? item.name : undefined,
          admin1: item.admin1,
          admin1Th: isThaiResult ? item.admin1 : undefined,
          country: item.country || item.country_code || '',
          countryTh: isThaiResult ? item.country || item.country_code || '' : undefined,
          countryCode: item.country_code,
          latitude: item.latitude,
          longitude: item.longitude,
          timezone: item.timezone,
        };
      });
    }
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err;
    if (localMatches.length > 0) return localMatches;
    throw err;
  }

  // Merge curated bilingual matches first, then unique Open-Meteo remote matches
  const merged: CityLocation[] = [...localMatches];
  for (const remote of remoteMatches) {
    const isDuplicate = merged.some(
      (existing) =>
        Math.abs(existing.latitude - remote.latitude) < 0.12 &&
        Math.abs(existing.longitude - remote.longitude) < 0.12,
    );
    if (!isDuplicate) {
      merged.push(remote);
    }
  }

  return merged.slice(0, 8);
}

export async function reverseLookupCity(
  latitude: number,
  longitude: number,
  language: AppLanguage = 'th',
): Promise<CityLocation> {
  const fallbackCity: CityLocation = {
    id: `geo-${latitude.toFixed(2)}-${longitude.toFixed(2)}`,
    name: 'Current Location',
    nameTh: 'ตำแหน่งปัจจุบัน',
    country: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    countryTh: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
    latitude,
    longitude,
  };

  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
      latitude,
    )}&longitude=${encodeURIComponent(longitude)}&localityLanguage=${language}`;
    const data = await fetchJsonWithTimeout<{
      city?: string;
      locality?: string;
      principalSubdivision?: string;
      countryName?: string;
      countryCode?: string;
    }>(url, 3500);

    const resolvedName = data.city || data.locality || data.principalSubdivision;
    if (!resolvedName) return fallbackCity;

    const admin =
      data.principalSubdivision && data.principalSubdivision !== resolvedName
        ? data.principalSubdivision
        : undefined;

    return {
      id: `geo-${latitude.toFixed(2)}-${longitude.toFixed(2)}`,
      name: resolvedName,
      nameTh: language === 'th' ? resolvedName : undefined,
      admin1: admin,
      admin1Th: language === 'th' ? admin : undefined,
      country: data.countryName || '',
      countryTh: language === 'th' ? data.countryName || '' : undefined,
      countryCode: data.countryCode,
      latitude,
      longitude,
    };
  } catch {
    return fallbackCity;
  }
}

export async function fetchWeatherBundle(
  location: CityLocation,
  signal?: AbortSignal,
): Promise<WeatherBundle> {
  const forecastParams = new URLSearchParams({
    latitude: location.latitude.toFixed(4),
    longitude: location.longitude.toFixed(4),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'is_day',
      'uv_index',
      'visibility',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_probability_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const aqiParams = new URLSearchParams({
    latitude: location.latitude.toFixed(4),
    longitude: location.longitude.toFixed(4),
    current: 'us_aqi,european_aqi,pm2_5,pm10,ozone,nitrogen_dioxide',
    timezone: 'auto',
  });

  const [forecast, aqiRes] = await Promise.all([
    fetchJsonWithTimeout<OpenMeteoForecastResponse>(
      `${FORECAST_ENDPOINT}?${forecastParams.toString()}`,
      9000,
      signal,
    ),
    fetchJsonWithTimeout<OpenMeteoAirQualityResponse>(
      `${AIR_QUALITY_ENDPOINT}?${aqiParams.toString()}`,
      7000,
      signal,
    ).catch((): OpenMeteoAirQualityResponse => ({})),
  ]);

  // Match the current hour index in hourly.time (Open-Meteo returns local timestamps)
  const currentHourPrefix = forecast.current.time.slice(0, 13);
  let startIdx = forecast.hourly.time.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIdx < 0) startIdx = 0;

  const hourly: HourlyForecastItem[] = [];
  for (let i = startIdx; i < Math.min(startIdx + 24, forecast.hourly.time.length); i++) {
    hourly.push({
      timeIso: forecast.hourly.time[i],
      temperatureC: forecast.hourly.temperature_2m[i] ?? forecast.current.temperature_2m,
      precipitationProbability: forecast.hourly.precipitation_probability[i] ?? 0,
      weatherCode: forecast.hourly.weather_code[i] ?? forecast.current.weather_code,
      isDay: (forecast.hourly.is_day[i] ?? forecast.current.is_day) === 1,
      uvIndex: forecast.hourly.uv_index[i] ?? 0,
      visibilityMeters: forecast.hourly.visibility[i] ?? 10000,
    });
  }

  const daily: DailyForecastItem[] = forecast.daily.time.map((dateIso, i) => ({
    dateIso,
    weatherCode: forecast.daily.weather_code[i] ?? 0,
    tempMaxC: forecast.daily.temperature_2m_max[i] ?? forecast.current.temperature_2m,
    tempMinC: forecast.daily.temperature_2m_min[i] ?? forecast.current.temperature_2m,
    sunriseIso: forecast.daily.sunrise[i] ?? `${dateIso}T06:00`,
    sunsetIso: forecast.daily.sunset[i] ?? `${dateIso}T18:00`,
    uvIndexMax: forecast.daily.uv_index_max[i] ?? 0,
    precipitationProbabilityMax: forecast.daily.precipitation_probability_max[i] ?? 0,
  }));

  const currentHourlyUv = hourly[0]?.uvIndex ?? daily[0]?.uvIndexMax ?? 0;
  const currentVisibility = hourly[0]?.visibilityMeters ?? 12000;

  const airQuality: AirQualityData = {
    usAqi: Math.round(aqiRes.current?.us_aqi ?? 36),
    europeanAqi: Math.round(aqiRes.current?.european_aqi ?? 25),
    pm25: Number((aqiRes.current?.pm2_5 ?? 8.5).toFixed(1)),
    pm10: Number((aqiRes.current?.pm10 ?? 16.0).toFixed(1)),
    ozone: Math.round(aqiRes.current?.ozone ?? 42),
    nitrogenDioxide: Number((aqiRes.current?.nitrogen_dioxide ?? 11.2).toFixed(1)),
  };

  return {
    location: {
      ...location,
      timezone: forecast.timezone || location.timezone,
    },
    timezone: forecast.timezone || 'UTC',
    utcOffsetSeconds: forecast.utc_offset_seconds ?? 0,
    current: {
      temperatureC: forecast.current.temperature_2m,
      feelsLikeC: forecast.current.apparent_temperature,
      humidity: forecast.current.relative_humidity_2m,
      weatherCode: forecast.current.weather_code,
      isDay: forecast.current.is_day === 1,
      windSpeedKmh: forecast.current.wind_speed_10m,
      windDirectionDeg: forecast.current.wind_direction_10m,
      windGustsKmh: forecast.current.wind_gusts_10m,
      precipitationMm: forecast.current.precipitation,
      cloudCover: forecast.current.cloud_cover,
      pressureHpa: forecast.current.pressure_msl,
      uvIndex: Number(currentHourlyUv.toFixed(1)),
      visibilityMeters: currentVisibility,
      timeIso: forecast.current.time,
    },
    hourly,
    daily,
    airQuality,
    fetchedAt: Date.now(),
    isFallback: false,
  };
}
