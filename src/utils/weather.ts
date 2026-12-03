import type {
  AmbientThemeKey,
  AppLanguage,
  CityLocation,
  TemperatureUnit,
  UserPreferences,
  WeatherBundle,
  WeatherConditionKind,
} from '../types/weather';

export const DEFAULT_BANGKOK_LOCATION: CityLocation = {
  id: 'bangkok-th',
  name: 'Bangkok',
  nameTh: 'กรุงเทพมหานคร',
  admin1: 'Bangkok',
  admin1Th: 'กรุงเทพมหานคร',
  country: 'Thailand',
  countryTh: 'ประเทศไทย',
  countryCode: 'TH',
  latitude: 13.7563,
  longitude: 100.5018,
  timezone: 'Asia/Bangkok',
};

export const PRESET_CITIES: CityLocation[] = [
  DEFAULT_BANGKOK_LOCATION,
  {
    id: 'chiang-mai-th',
    name: 'Chiang Mai',
    nameTh: 'เชียงใหม่',
    admin1: 'Chiang Mai',
    admin1Th: 'จังหวัดเชียงใหม่',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 18.7883,
    longitude: 98.9853,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'phuket-th',
    name: 'Phuket',
    nameTh: 'ภูเก็ต',
    admin1: 'Phuket',
    admin1Th: 'จังหวัดภูเก็ต',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 7.8804,
    longitude: 98.3923,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'tokyo-jp',
    name: 'Tokyo',
    nameTh: 'โตเกียว',
    admin1: 'Tokyo',
    admin1Th: 'โตเกียว',
    country: 'Japan',
    countryTh: 'ญี่ปุ่น',
    countryCode: 'JP',
    latitude: 35.6762,
    longitude: 139.6503,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'london-gb',
    name: 'London',
    nameTh: 'ลอนดอน',
    admin1: 'England',
    admin1Th: 'อังกฤษ',
    country: 'United Kingdom',
    countryTh: 'สหราชอาณาจักร',
    countryCode: 'GB',
    latitude: 51.5074,
    longitude: -0.1278,
    timezone: 'Europe/London',
  },
  {
    id: 'new-york-us',
    name: 'New York',
    nameTh: 'นิวยอร์ก',
    admin1: 'New York',
    admin1Th: 'นิวยอร์ก',
    country: 'United States',
    countryTh: 'สหรัฐอเมริกา',
    countryCode: 'US',
    latitude: 40.7128,
    longitude: -74.006,
    timezone: 'America/New_York',
  },
];

// Additional popular Thai & Asian cities for instant bilingual autocomplete matching
export const THAI_SEARCH_DIRECTORY: CityLocation[] = [
  ...PRESET_CITIES,
  {
    id: 'khon-kaen-th',
    name: 'Khon Kaen',
    nameTh: 'ขอนแก่น',
    admin1: 'Khon Kaen',
    admin1Th: 'จังหวัดขอนแก่น',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 16.4419,
    longitude: 102.8359,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'pattaya-th',
    name: 'Pattaya',
    nameTh: 'พัทยา',
    admin1: 'Chon Buri',
    admin1Th: 'จังหวัดชลบุรี',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 12.9236,
    longitude: 100.8825,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'hat-yai-th',
    name: 'Hat Yai',
    nameTh: 'หาดใหญ่',
    admin1: 'Songkhla',
    admin1Th: 'จังหวัดสงขลา',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 7.0086,
    longitude: 100.4747,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'chiang-rai-th',
    name: 'Chiang Rai',
    nameTh: 'เชียงราย',
    admin1: 'Chiang Rai',
    admin1Th: 'จังหวัดเชียงราย',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 19.9105,
    longitude: 99.8406,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'nakhon-ratchasima-th',
    name: 'Nakhon Ratchasima',
    nameTh: 'นครราชสีมา',
    admin1: 'Nakhon Ratchasima',
    admin1Th: 'จังหวัดนครราชสีมา (โคราช)',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 14.9799,
    longitude: 102.0978,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'hua-hin-th',
    name: 'Hua Hin',
    nameTh: 'หัวหิน',
    admin1: 'Prachuap Khiri Khan',
    admin1Th: 'จังหวัดประจวบคีรีขันธ์',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 12.5684,
    longitude: 99.9577,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'krabi-th',
    name: 'Krabi',
    nameTh: 'กระบี่',
    admin1: 'Krabi',
    admin1Th: 'จังหวัดกระบี่',
    country: 'Thailand',
    countryTh: 'ประเทศไทย',
    countryCode: 'TH',
    latitude: 8.0863,
    longitude: 98.9063,
    timezone: 'Asia/Bangkok',
  },
  {
    id: 'seoul-kr',
    name: 'Seoul',
    nameTh: 'โซล',
    admin1: 'Seoul',
    admin1Th: 'โซล',
    country: 'South Korea',
    countryTh: 'เกาหลีใต้',
    countryCode: 'KR',
    latitude: 37.5665,
    longitude: 126.978,
    timezone: 'Asia/Seoul',
  },
  {
    id: 'singapore-sg',
    name: 'Singapore',
    nameTh: 'สิงคโปร์',
    admin1: 'Singapore',
    admin1Th: 'สิงคโปร์',
    country: 'Singapore',
    countryTh: 'สิงคโปร์',
    countryCode: 'SG',
    latitude: 1.3521,
    longitude: 103.8198,
    timezone: 'Asia/Singapore',
  },
  {
    id: 'osaka-jp',
    name: 'Osaka',
    nameTh: 'โอซาก้า',
    admin1: 'Osaka',
    admin1Th: 'โอซาก้า',
    country: 'Japan',
    countryTh: 'ญี่ปุ่น',
    countryCode: 'JP',
    latitude: 34.6937,
    longitude: 135.5023,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'paris-fr',
    name: 'Paris',
    nameTh: 'ปารีส',
    admin1: 'Île-de-France',
    admin1Th: 'อีล-เดอ-ฟร็องส์',
    country: 'France',
    countryTh: 'ฝรั่งเศส',
    countryCode: 'FR',
    latitude: 48.8566,
    longitude: 2.3522,
    timezone: 'Europe/Paris',
  },
  {
    id: 'sydney-au',
    name: 'Sydney',
    nameTh: 'ซิดนีย์',
    admin1: 'New South Wales',
    admin1Th: 'นิวเซาท์เวลส์',
    country: 'Australia',
    countryTh: 'ออสเตรเลีย',
    countryCode: 'AU',
    latitude: -33.8688,
    longitude: 151.2093,
    timezone: 'Australia/Sydney',
  },
];

export function matchLocalDirectoryCities(query: string): CityLocation[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const aliases: Record<string, string[]> = {
    'bangkok-th': ['กทม', 'บางกอก', 'กรุงเทพ'],
    'nakhon-ratchasima-th': ['โคราช'],
    'chiang-mai-th': ['ชม', 'เจียงใหม่'],
  };
  return THAI_SEARCH_DIRECTORY.filter((city) => {
    const fields = [
      city.name,
      city.nameTh,
      city.admin1,
      city.admin1Th,
      city.country,
      city.countryTh,
      ...(aliases[city.id] ?? []),
    ]
      .filter(Boolean)
      .map((s) => s!.toLowerCase());
    return fields.some((field) => field.includes(q));
  });
}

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

export function formatWindSpeed(
  speedKmh: number,
  unit: TemperatureUnit,
  lang: AppLanguage = 'en',
): {
  value: number;
  unitLabel: string;
} {
  if (unit === 'F') {
    return {
      value: Math.round(speedKmh * 0.621371),
      unitLabel: lang === 'th' ? 'ไมล์/ชม.' : 'mph',
    };
  }
  return {
    value: Math.round(speedKmh),
    unitLabel: lang === 'th' ? 'กม./ชม.' : 'km/h',
  };
}

export function formatVisibility(
  meters: number,
  unit: TemperatureUnit,
  lang: AppLanguage = 'en',
): {
  value: string;
  unitLabel: string;
  description: string;
} {
  const km = Math.max(0, meters / 1000);
  const description =
    lang === 'th'
      ? km >= 16
        ? 'ทัศนวิสัยดีเยี่ยม'
        : km >= 10
          ? 'มองเห็นชัดเจน'
          : km >= 5
            ? 'มีหมอกควันเล็กน้อย'
            : km >= 2
              ? 'มีหมอกหรือฝุ่นปานกลาง'
              : 'ทัศนวิสัยต่ำ'
      : km >= 16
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
      unitLabel: lang === 'th' ? 'ไมล์' : 'mi',
      description,
    };
  }

  return {
    value: km >= 9.95 ? Math.round(km).toString() : km.toFixed(1),
    unitLabel: lang === 'th' ? 'กม.' : 'km',
    description,
  };
}

export interface WeatherMeta {
  label: string;
  shortLabel: string;
  kind: WeatherConditionKind;
}

export function getWeatherMeta(code: number, lang: AppLanguage = 'en'): WeatherMeta {
  const isTh = lang === 'th';
  if (code === 0) {
    return {
      label: isTh ? 'ท้องฟ้าแจ่มใส' : 'Clear Sky',
      shortLabel: isTh ? 'แจ่มใส' : 'Clear',
      kind: 'clear',
    };
  }
  if (code === 1) {
    return {
      label: isTh ? 'ท้องฟ้าโปร่ง' : 'Mainly Clear',
      shortLabel: isTh ? 'โปร่งใส' : 'Clear',
      kind: 'clear',
    };
  }
  if (code === 2) {
    return {
      label: isTh ? 'มีเมฆบางส่วน' : 'Partly Cloudy',
      shortLabel: isTh ? 'เมฆบางส่วน' : 'Partly Cloudy',
      kind: 'partly-cloudy',
    };
  }
  if (code === 3) {
    return {
      label: isTh ? 'มีเมฆมาก' : 'Overcast',
      shortLabel: isTh ? 'เมฆมาก' : 'Overcast',
      kind: 'cloudy',
    };
  }
  if (code === 45 || code === 48) {
    return {
      label: isTh ? 'มีหมอก' : 'Fog & Mist',
      shortLabel: isTh ? 'หมอก' : 'Fog',
      kind: 'fog',
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      label: isTh ? 'ฝนตกปรอยๆ' : 'Light Drizzle',
      shortLabel: isTh ? 'ฝนปรอย' : 'Drizzle',
      kind: 'drizzle',
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    const heavy = code === 65 || code === 82;
    return {
      label: isTh ? (heavy ? 'ฝนตกหนัก' : 'มีฝนตก') : heavy ? 'Heavy Rain' : 'Rain Showers',
      shortLabel: isTh ? 'ฝนตก' : 'Rain',
      kind: 'rain',
    };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      label: isTh ? 'หิมะตก' : 'Snowfall',
      shortLabel: isTh ? 'หิมะ' : 'Snow',
      kind: 'snow',
    };
  }
  if (code >= 95 && code <= 99) {
    return {
      label: isTh ? 'พายุฝนฟ้าคะนอง' : 'Thunderstorm',
      shortLabel: isTh ? 'พายุฝน' : 'Storm',
      kind: 'thunderstorm',
    };
  }
  return {
    label: isTh ? 'มีเมฆบางส่วน' : 'Partly Cloudy',
    shortLabel: isTh ? 'มีเมฆ' : 'Cloudy',
    kind: 'partly-cloudy',
  };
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

  if (
    typeof localHour === 'number' &&
    (localHour === 6 || localHour === 7 || localHour === 17 || localHour === 18)
  ) {
    return 'golden-hour';
  }

  return 'sunny-day';
}

export function getCompassDirection(degrees: number, lang: AppLanguage = 'en'): string {
  const normalized = ((degrees % 360) + 360) % 360;
  const directions =
    lang === 'th'
      ? ['เหนือ', 'ตอ.น.', 'ตะวันออก', 'ตอ.ต.', 'ใต้', 'ตต.ต.', 'ตะวันตก', 'ตต.น.']
      : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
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

export function getHumidityComfort(humidityPct: number, lang: AppLanguage = 'en'): string {
  if (lang === 'th') {
    if (humidityPct < 30) return 'อากาศแห้ง';
    if (humidityPct <= 55) return 'สบายตัว';
    if (humidityPct <= 70) return 'ค่อนข้างชื้น';
    return 'อบอ้าวชื้น';
  }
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
  lang: AppLanguage = 'en',
): string {
  const diffC = feelsLikeC - actualC;
  const displayDiff = Math.abs(
    Math.round(convertTemp(feelsLikeC, unit) - convertTemp(actualC, unit)),
  );
  if (Math.abs(diffC) < 1 || displayDiff === 0) {
    return lang === 'th'
      ? 'ใกล้เคียงกับอุณหภูมิจริง'
      : 'Similar to the actual temperature';
  }
  if (diffC > 0) {
    if (lang === 'th') {
      return humidity >= 60
        ? `ความชื้นทำให้รู้สึกร้อนขึ้น ${displayDiff}°`
        : `แดดทำให้รู้สึกร้อนขึ้น ${displayDiff}°`;
    }
    return humidity >= 60
      ? `Humidity makes it feel ${displayDiff}° warmer`
      : `Feels ${displayDiff}° warmer in sunlight`;
  }
  if (lang === 'th') {
    return windKmh >= 15
      ? `ลมทำให้รู้สึกเย็นลง ${displayDiff}°`
      : `รู้สึกเย็นกว่าอุณหภูมิจริง ${displayDiff}°`;
  }
  return windKmh >= 15
    ? `Wind chill makes it feel ${displayDiff}° cooler`
    : `Feels ${displayDiff}° cooler than actual`;
}

export function getUvCategory(
  uvIndex: number,
  lang: AppLanguage = 'en',
): {
  label: string;
  advice: string;
  percent: number;
} {
  const clamped = Math.max(0, uvIndex);
  const percent = Math.min(100, (clamped / 11) * 100);
  if (clamped < 3) {
    return {
      label: lang === 'th' ? 'ต่ำ' : 'Low',
      advice:
        lang === 'th' ? 'ไม่ต้องป้องกันแสงแดดมากนัก' : 'Minimal sun protection needed',
      percent,
    };
  }
  if (clamped < 6) {
    return {
      label: lang === 'th' ? 'ปานกลาง' : 'Moderate',
      advice:
        lang === 'th' ? 'สวมแว่นกันแดดและทา SPF 30+' : 'Wear sunglasses & SPF 30+',
      percent,
    };
  }
  if (clamped < 8) {
    return {
      label: lang === 'th' ? 'สูง' : 'High',
      advice: lang === 'th' ? 'ควรหลบแดดในช่วงเที่ยงวัน' : 'Seek shade around midday',
      percent,
    };
  }
  if (clamped < 11) {
    return {
      label: lang === 'th' ? 'สูงมาก' : 'Very High',
      advice:
        lang === 'th' ? 'ควรป้องกันแสงแดดเป็นพิเศษ' : 'Extra sun protection essential',
      percent,
    };
  }
  return {
    label: lang === 'th' ? 'อันตราย' : 'Extreme',
    advice: lang === 'th' ? 'หลีกเลี่ยงแดดจัดโดยตรง' : 'Avoid direct midday sun',
    percent,
  };
}

export function getAqiCategory(
  usAqi: number,
  lang: AppLanguage = 'en',
): {
  label: string;
  advice: string;
  percent: number;
  toneClass: string;
} {
  const clamped = Math.max(0, usAqi);
  const percent = Math.min(100, (clamped / 250) * 100);
  if (clamped <= 50) {
    return {
      label: lang === 'th' ? 'ดี' : 'Good',
      advice:
        lang === 'th' ? 'อากาศสะอาด เหมาะกับกิจกรรมกลางแจ้ง' : 'Clean air for outdoor activity',
      percent,
      toneClass: 'text-emerald-300',
    };
  }
  if (clamped <= 100) {
    return {
      label: lang === 'th' ? 'ปานกลาง' : 'Moderate',
      advice:
        lang === 'th' ? 'คุณภาพอากาศอยู่ในเกณฑ์รับได้' : 'Acceptable air quality overall',
      percent,
      toneClass: 'text-amber-200',
    };
  }
  if (clamped <= 150) {
    return {
      label: lang === 'th' ? 'เริ่มกระทบกลุ่มเสี่ยง' : 'Sensitive',
      advice:
        lang === 'th' ? 'ควรลดกิจกรรมกลางแจ้งเป็นเวลานาน' : 'Limit prolonged outdoor exertion',
      percent,
      toneClass: 'text-orange-300',
    };
  }
  if (clamped <= 200) {
    return {
      label: lang === 'th' ? 'มีผลต่อสุขภาพ' : 'Unhealthy',
      advice: lang === 'th' ? 'ควรสวมหน้ากากเมื่ออยู่กลางแจ้ง' : 'Consider a mask outdoors',
      percent,
      toneClass: 'text-rose-300',
    };
  }
  return {
    label: lang === 'th' ? 'อันตราย' : 'Very Unhealthy',
    advice:
      lang === 'th' ? 'หลีกเลี่ยงกิจกรรมกลางแจ้ง' : 'Avoid strenuous outdoor activity',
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

export function formatLocalClock(
  date: Date,
  timezone: string,
  lang: AppLanguage = 'en',
): {
  time: string;
  dateLabel: string;
  hour24: number;
} {
  const locale = lang === 'th' ? 'th-TH' : 'en-US';
  try {
    const rawTime = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      hour: lang === 'th' ? '2-digit' : 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: lang !== 'th',
    }).format(date);

    const time = lang === 'th' ? `${rawTime} น.` : rawTime;

    const dateLabel = new Intl.DateTimeFormat(locale, {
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
      time: date.toLocaleTimeString(locale, {
        hour: lang === 'th' ? '2-digit' : 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: lang !== 'th',
      }),
      dateLabel: date.toLocaleDateString(locale, {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
      }),
      hour24: date.getHours(),
    };
  }
}

export function formatHourLabel(
  timeIso: string,
  index: number,
  lang: AppLanguage = 'en',
): string {
  if (index === 0) return lang === 'th' ? 'ตอนนี้' : 'Now';
  const match = timeIso.match(/T(\d{2}):/);
  if (!match) return timeIso;
  const hour24 = Number.parseInt(match[1], 10);
  if (lang === 'th') {
    return `${String(hour24).padStart(2, '0')}:00`;
  }
  if (hour24 === 0) return '12 AM';
  if (hour24 === 12) return '12 PM';
  return hour24 > 12 ? `${hour24 - 12} PM` : `${hour24} AM`;
}

export function formatIsoClockShort(timeIso: string, lang: AppLanguage = 'en'): string {
  const match = timeIso.match(/T(\d{2}):(\d{2})/);
  if (!match) return '--:--';
  const hour24 = Number.parseInt(match[1], 10);
  const mins = match[2];
  if (lang === 'th') {
    return `${String(hour24).padStart(2, '0')}:${mins} น.`;
  }
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12}:${mins} ${suffix}`;
}

export function formatWeekdayShort(
  dateIso: string,
  index: number,
  lang: AppLanguage = 'en',
): string {
  if (index === 0) return lang === 'th' ? 'วันนี้' : 'Today';
  const [y, m, d] = dateIso.split('-').map((n) => Number.parseInt(n, 10));
  if (!y || !m || !d) return dateIso;
  const utcDate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(utcDate);
}

function hydrateCityLocalization(loc: CityLocation): CityLocation {
  const known = THAI_SEARCH_DIRECTORY.find(
    (item) =>
      item.id === loc.id ||
      (Math.abs(item.latitude - loc.latitude) < 0.08 &&
        Math.abs(item.longitude - loc.longitude) < 0.08),
  );
  if (!known) return loc;
  return {
    ...loc,
    nameTh: loc.nameTh || known.nameTh,
    admin1Th: loc.admin1Th || known.admin1Th,
    countryTh: loc.countryTh || known.countryTh,
  };
}

export function loadUserPreferences(storage?: Pick<Storage, 'getItem'>): UserPreferences {
  const defaults: UserPreferences = {
    unit: 'C',
    language: 'th',
    lastLocation: DEFAULT_BANGKOK_LOCATION,
    savedLocations: [DEFAULT_BANGKOK_LOCATION, PRESET_CITIES[1], PRESET_CITIES[3]],
  };

  if (!storage) return defaults;

  try {
    const raw = storage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    const unit: TemperatureUnit = parsed.unit === 'F' ? 'F' : 'C';
    const language: AppLanguage = parsed.language === 'en' ? 'en' : 'th';
    const lastLocation =
      parsed.lastLocation &&
      typeof parsed.lastLocation.name === 'string' &&
      typeof parsed.lastLocation.latitude === 'number' &&
      typeof parsed.lastLocation.longitude === 'number'
        ? hydrateCityLocalization(parsed.lastLocation)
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
          .map(hydrateCityLocalization)
          .slice(0, 6)
      : defaults.savedLocations;

    return {
      unit,
      language,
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
    return {
      ...entry,
      location: hydrateCityLocalization(entry.location),
    };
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
      uvIndex: isDay
        ? Math.max(0, Number((Math.sin(((h - 6) / 12) * Math.PI) * 8).toFixed(1)))
        : 0,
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
    location: hydrateCityLocalization(location),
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
