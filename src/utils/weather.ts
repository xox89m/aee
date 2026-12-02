import type {
  AmbientThemeKey,
  CityLocation,
  TemperatureUnit,
  UserPreferences,
  WeatherBundle,
  WeatherConditionKind,
} from '../types/weather';

export const DEFAULT_BANGKOK_LOCATION: CityLocation = {
  id: 'bangkok-th',
  name: 'Bangkok',
  admin1: 'Bangkok',
  country: 'Thailand',
  countryCode: 'TH',
  latitude: 13.7563,
  longitude: 100.5018,
  timezone: 'Asia/Bangkok',
};

export const PRESET_CITIES: CityLocation[] = [
  DEFAULT_BANGKOK_LOCATION,
  {
    id: 'tokyo-jp',
    name: 'Tokyo',
    admin1: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    latitude: 35.6762,
    longitude: 139.6503,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'london-gb',
    name: 'London',
    admin1: 'England',
    country: 'United Kingdom',
    countryCode: 'GB',
    latitude: 51.5074,
    longitude: -0.1278,
    timezone: 'Europe/London',
  },
  {
    id: 'new-york-us',
    name: 'New York',
    admin1: 'New York',
    country: 'United States',
    countryCode: 'US',
    latitude: 40.7128,
    longitude: -74.006,
    timezone: 'America/New_York',
  },
  {
    id: 'chiang-mai-th',
    name: 'Chiang Mai',
    admin1: 'Chiang Mai',
    country: 'Thailand',
    countryCode: 'TH',
    latitude: 18.7883,
    longitude: 98.9853,
    timezone: 'Asia/Bangkok',
  },
];

export const PREFERENCES_STORAGE_KEY = 'aether_weather_prefs_v1';
export const WEATHER_CACHE_STORAGE_KEY = 'aether_weather_cache_v1';

export function convertTemp(tempC: number, unit: TemperatureUnit): number {
  if (unit === 'F') {
    return (tempC * 9) / 5 + 32;
  }
  return tempC;
}

export function formatTemp(tempC: number, unit: TemperatureUnit): string {
  return `${Math.round(convertTemp(tempC, unit))}°`;
}

export function formatWindSpeed(speedKmh: number, unit: TemperatureUnit): {
  value: number;
  unitLabel: string;
} {
  if (unit === 'F') {
    return {
      value: Math.round(speedKmh * 0.621371),
      unitLabel: 'mph',
    };
  }
  return {
    value: Math.round(speedKmh),
    unitLabel: 'km/h',
  };
}

export function formatVisibility(meters: number, unit: TemperatureUnit): {
  value: string;
  unitLabel: string;
  description: string;
} {
  const km = Math.max(0, meters / 1000);
  const description =
    km >= 16
      ? 'Crystal clear view'
      : km >= 10
        ? 'Clear visibility'
        : km >= 5
          ? 'Light atmospheric haze'
          : km >= 2
            ? 'Moderate haze or mist'
            : 'Low visibility';

  if (unit === 'F') {
    const miles = km * 0.621371;
    return {
      value: miles >= 9.95 ? Math.round(miles).toString() : miles.toFixed(1),
      unitLabel: 'mi',
      description,
    };
  }

  return {
    value: km >= 9.95 ? Math.round(km).toString() : km.toFixed(1),
    unitLabel: 'km',
    description,
  };
}

export interface WeatherMeta {
  label: string;
  shortLabel: string;
  kind: WeatherConditionKind;
}

export function getWeatherMeta(code: number): WeatherMeta {
  if (code === 0) {
    return { label: 'Clear Sky', shortLabel: 'Clear', kind: 'clear' };
  }
  if (code === 1) {
    return { label: 'Mainly Clear', shortLabel: 'Clear', kind: 'clear' };
  }
  if (code === 2) {
    return { label: 'Partly Cloudy', shortLabel: 'Partly Cloudy', kind: 'partly-cloudy' };
  }
  if (code === 3) {
    return { label: 'Overcast', shortLabel: 'Overcast', kind: 'cloudy' };
  }
  if (code === 45 || code === 48) {
    return { label: 'Fog & Mist', shortLabel: 'Fog', kind: 'fog' };
  }
  if (code >= 51 && code <= 57) {
    return { label: 'Light Drizzle', shortLabel: 'Drizzle', kind: 'drizzle' };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      label: code === 65 || code === 82 ? 'Heavy Rain' : 'Rain Showers',
      shortLabel: 'Rain',
      kind: 'rain',
    };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snowfall', shortLabel: 'Snow', kind: 'snow' };
  }
  if (code >= 95 && code <= 99) {
    return { label: 'Thunderstorm', shortLabel: 'Storm', kind: 'thunderstorm' };
  }
  return { label: 'Partly Cloudy', shortLabel: 'Cloudy', kind: 'partly-cloudy' };
}

export function resolveAmbientTheme(
  weatherCode: number,
  isDay: boolean,
  localHour?: number,
): AmbientThemeKey {
  const { kind } = getWeatherMeta(weatherCode);

  if (kind === 'thunderstorm') return 'storm';
  if (kind === 'rain' || kind === 'drizzle') return 'rainy';
  if (kind === 'snow') return 'snow';

  if (!isDay) {
    return kind === 'cloudy' || kind === 'fog' ? 'cloudy-night' : 'clear-night';
  }

  if (kind === 'cloudy' || kind === 'fog') {
    return 'cloudy-day';
  }

  if (typeof localHour === 'number' && (localHour === 6 || localHour === 7 || localHour === 17 || localHour === 18)) {
    return 'golden-hour';
  }

  return 'sunny-day';
}

export function getCompassDirection(degrees: number): string {
  const normalized = ((degrees % 360) + 360) % 360;
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(normalized / 45) % 8;
  return directions[index];
}

export function calculateDewPointC(tempC: number, humidityPct: number): number {
  const rh = Math.min(100, Math.max(1, humidityPct));
  const a = 17.625;
  const b = 243.04;
  const alpha = Math.log(rh / 100) + (a * tempC) / (b + tempC);
  return (b * alpha) / (a - alpha);
}

export function getHumidityComfort(humidityPct: number): string {
  if (humidityPct < 30) return 'Dry air';
  if (humidityPct <= 55) return 'Comfortable';
  if (humidityPct <= 70) return 'Slightly humid';
  return 'Muggy & tropical';
}

export function getFeelsLikeDeltaText(
  actualC: number,
  feelsLikeC: number,
  humidity: number,
  windKmh: number,
  unit: TemperatureUnit,
): string {
  const diffC = feelsLikeC - actualC;
  const displayDiff = Math.abs(
    Math.round(convertTemp(feelsLikeC, unit) - convertTemp(actualC, unit)),
  );
  if (Math.abs(diffC) < 1 || displayDiff === 0) {
    return 'Similar to the actual temperature';
  }
  if (diffC > 0) {
    return humidity >= 60
      ? `Humidity makes it feel ${displayDiff}° warmer`
      : `Feels ${displayDiff}° warmer in sunlight`;
  }
  return windKmh >= 15
    ? `Wind chill makes it feel ${displayDiff}° cooler`
    : `Feels ${displayDiff}° cooler than actual`;
}

export function getUvCategory(uvIndex: number): {
  label: string;
  advice: string;
  percent: number;
} {
  const clamped = Math.max(0, uvIndex);
  const percent = Math.min(100, (clamped / 11) * 100);
  if (clamped < 3) {
    return { label: 'Low', advice: 'Minimal sun protection needed', percent };
  }
  if (clamped < 6) {
    return { label: 'Moderate', advice: 'Wear sunglasses & SPF 30+', percent };
  }
  if (clamped < 8) {
    return { label: 'High', advice: 'Seek shade around midday', percent };
  }
  if (clamped < 11) {
    return { label: 'Very High', advice: 'Extra sun protection essential', percent };
  }
  return { label: 'Extreme', advice: 'Avoid direct midday sun', percent };
}

export function getAqiCategory(usAqi: number): {
  label: string;
  advice: string;
  percent: number;
  toneClass: string;
} {
  const clamped = Math.max(0, usAqi);
  const percent = Math.min(100, (clamped / 250) * 100);
  if (clamped <= 50) {
    return {
      label: 'Good',
      advice: 'Clean air for outdoor activity',
      percent,
      toneClass: 'text-emerald-300',
    };
  }
  if (clamped <= 100) {
    return {
      label: 'Moderate',
      advice: 'Acceptable air quality overall',
      percent,
      toneClass: 'text-amber-200',
    };
  }
  if (clamped <= 150) {
    return {
      label: 'Sensitive',
      advice: 'Limit prolonged outdoor exertion',
      percent,
      toneClass: 'text-orange-300',
    };
  }
  if (clamped <= 200) {
    return {
      label: 'Unhealthy',
      advice: 'Consider a mask outdoors',
      percent,
      toneClass: 'text-rose-300',
    };
  }
  return {
    label: 'Very Unhealthy',
    advice: 'Avoid strenuous outdoor activity',
    percent,
    toneClass: 'text-fuchsia-300',
  };
}

export function computeRangeBarGeometry(
  dayMin: number,
  dayMax: number,
  weekMin: number,
  weekMax: number,
): { leftPct: number; widthPct: number } {
  const span = weekMax - weekMin;
  if (span <= 0.01) {
    return { leftPct: 0, widthPct: 100 };
  }
  const rawLeft = ((dayMin - weekMin) / span) * 100;
  const rawRight = ((dayMax - weekMin) / span) * 100;
  const leftPct = Math.max(0, Math.min(92, rawLeft));
  const widthPct = Math.max(8, Math.min(100 - leftPct, rawRight - leftPct));
  return {
    leftPct: Number(leftPct.toFixed(2)),
    widthPct: Number(widthPct.toFixed(2)),
  };
}

export function formatLocalClock(date: Date, timezone: string): {
  time: string;
  dateLabel: string;
  hour24: number;
} {
  try {
    const time = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);

    const dateLabel = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    }).format(date);

    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      hour12: false,
    }).format(date);

    const hour24 = Number.parseInt(hourStr, 10) % 24;
    return { time, dateLabel, hour24: Number.isNaN(hour24) ? 12 : hour24 };
  } catch {
    return {
      time: date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
      }),
      dateLabel: date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
      }),
      hour24: date.getHours(),
    };
  }
}

export function formatHourLabel(timeIso: string, index: number): string {
  if (index === 0) return 'Now';
  const match = timeIso.match(/T(\d{2}):/);
  if (!match) return timeIso;
  const hour24 = Number.parseInt(match[1], 10);
  if (hour24 === 0) return '12 AM';
  if (hour24 === 12) return '12 PM';
  return hour24 > 12 ? `${hour24 - 12} PM` : `${hour24} AM`;
}

export function formatIsoClockShort(timeIso: string): string {
  const match = timeIso.match(/T(\d{2}):(\d{2})/);
  if (!match) return '--:--';
  const hour24 = Number.parseInt(match[1], 10);
  const mins = match[2];
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12}:${mins} ${suffix}`;
}

export function formatWeekdayShort(dateIso: string, index: number): string {
  if (index === 0) return 'Today';
  const [y, m, d] = dateIso.split('-').map((n) => Number.parseInt(n, 10));
  if (!y || !m || !d) return dateIso;
  const utcDate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(utcDate);
}

export function loadUserPreferences(storage?: Pick<Storage, 'getItem'>): UserPreferences {
  const defaults: UserPreferences = {
    unit: 'C',
    lastLocation: DEFAULT_BANGKOK_LOCATION,
    savedLocations: [DEFAULT_BANGKOK_LOCATION, PRESET_CITIES[1], PRESET_CITIES[2]],
  };

  if (!storage) return defaults;

  try {
    const raw = storage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    const unit: TemperatureUnit = parsed.unit === 'F' ? 'F' : 'C';
    const lastLocation =
      parsed.lastLocation &&
      typeof parsed.lastLocation.name === 'string' &&
      typeof parsed.lastLocation.latitude === 'number' &&
      typeof parsed.lastLocation.longitude === 'number'
        ? parsed.lastLocation
        : DEFAULT_BANGKOK_LOCATION;

    const savedLocations = Array.isArray(parsed.savedLocations)
      ? parsed.savedLocations
          .filter(
            (loc): loc is CityLocation =>
              Boolean(loc) &&
              typeof loc.id === 'string' &&
              typeof loc.name === 'string' &&
              typeof loc.latitude === 'number' &&
              typeof loc.longitude === 'number',
          )
          .slice(0, 6)
      : defaults.savedLocations;

    return {
      unit,
      lastLocation,
      savedLocations: savedLocations.length > 0 ? savedLocations : [DEFAULT_BANGKOK_LOCATION],
    };
  } catch {
    return defaults;
  }
}

export function saveUserPreferences(
  prefs: UserPreferences,
  storage?: Pick<Storage, 'setItem'>,
): void {
  if (!storage) return;
  try {
    storage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore quota / privacy mode errors
  }
}

export function loadCachedWeather(
  locationId: string,
  storage?: Pick<Storage, 'getItem'>,
): WeatherBundle | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(WEATHER_CACHE_STORAGE_KEY);
    if (!raw) return null;
    const cache = JSON.parse(raw) as Record<string, WeatherBundle>;
    const entry = cache[locationId];
    if (!entry || !entry.current || !Array.isArray(entry.hourly)) return null;
    return entry;
  } catch {
    return null;
  }
}

export function saveCachedWeather(
  bundle: WeatherBundle,
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
): void {
  if (!storage) return;
  try {
    const raw = storage.getItem(WEATHER_CACHE_STORAGE_KEY);
    const cache: Record<string, WeatherBundle> = raw ? JSON.parse(raw) : {};
    cache[bundle.location.id] = bundle;
    // Keep at most 8 cached cities
    const keys = Object.keys(cache);
    if (keys.length > 8) {
      keys
        .sort((a, b) => (cache[a]?.fetchedAt ?? 0) - (cache[b]?.fetchedAt ?? 0))
        .slice(0, keys.length - 8)
        .forEach((oldKey) => {
          delete cache[oldKey];
        });
    }
    storage.setItem(WEATHER_CACHE_STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Deterministic resilient fallback dataset if Open-Meteo is unreachable (e.g. offline mode).
 */
export function buildFallbackWeather(location: CityLocation): WeatherBundle {
  const timezone = location.timezone || 'Asia/Bangkok';
  const now = new Date();
  const baseTemp = location.latitude > 45 ? 12 : location.latitude > 30 ? 21 : 32;
  const pad = (n: number) => String(n).padStart(2, '0');

  const hourly = Array.from({ length: 24 }, (_, idx) => {
    const dt = new Date(now.getTime() + idx * 3600_000);
    const h = dt.getHours();
    const isDay = h >= 6 && h < 19;
    const wave = Math.sin(((h - 9) / 24) * Math.PI * 2) * 3.5;
    const temp = Number((baseTemp + wave).toFixed(1));
    return {
      timeIso: `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(h)}:00`,
      temperatureC: temp,
      precipitationProbability: idx % 5 === 0 ? 30 : 10,
      weatherCode: idx % 5 === 0 ? 2 : isDay ? 1 : 0,
      isDay,
      uvIndex: isDay ? Math.max(0, Number((Math.sin(((h - 6) / 12) * Math.PI) * 8).toFixed(1))) : 0,
      visibilityMeters: 16000,
    };
  });

  const daily = Array.from({ length: 7 }, (_, idx) => {
    const dt = new Date(now.getTime() + idx * 86400_000);
    const dateStr = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    const codes = [1, 2, 61, 2, 0, 1, 80];
    return {
      dateIso: dateStr,
      weatherCode: codes[idx % codes.length],
      tempMaxC: baseTemp + 3 + (idx % 3) - 1,
      tempMinC: baseTemp - 5 + (idx % 2),
      sunriseIso: `${dateStr}T06:24`,
      sunsetIso: `${dateStr}T17:52`,
      uvIndexMax: 8.2,
      precipitationProbabilityMax: codes[idx % codes.length] >= 60 ? 65 : 15,
    };
  });

  return {
    location,
    timezone,
    utcOffsetSeconds: 25200,
    current: {
      temperatureC: hourly[0].temperatureC,
      feelsLikeC: hourly[0].temperatureC + 2.5,
      humidity: 64,
      weatherCode: 1,
      isDay: hourly[0].isDay,
      windSpeedKmh: 12.4,
      windDirectionDeg: 215,
      windGustsKmh: 21.0,
      precipitationMm: 0,
      cloudCover: 24,
      pressureHpa: 1011,
      uvIndex: hourly[0].uvIndex,
      visibilityMeters: 16000,
      timeIso: hourly[0].timeIso,
    },
    hourly,
    daily,
    airQuality: {
      usAqi: 42,
      europeanAqi: 28,
      pm25: 10.4,
      pm10: 19.2,
      ozone: 48,
      nitrogenDioxide: 14.5,
    },
    fetchedAt: Date.now(),
    isFallback: true,
  };
}
