import type { AppLanguage, CityLocation } from '../types/weather';

export interface UiStrings {
  searchPlaceholder: string;
  searchLabel: string;
  clearSearch: string;
  useMyLocation: string;
  featuredDestinations: string;
  searchResults: string;
  searchError: string;
  noSearchResults: (query: string) => string;
  currentTag: string;
  saved: string;
  saveCity: string;
  refreshWeather: string;
  highShort: string;
  lowShort: string;
  feelsLikePrefix: string;
  hourlyTitle: string;
  rainChanceSuffix: (pct: number) => string;
  scrollLeft: string;
  scrollRight: string;
  dailyTitle: string;
  uvTitle: string;
  peakPrefix: string;
  windTitle: string;
  gustsLabel: (val: number, unit: string) => string;
  pressureLabel: (hpa: number) => string;
  humidityTitle: string;
  dewPointLabel: (temp: string) => string;
  feelsLikeTitle: string;
  actualPrefix: string;
  visibilityTitle: string;
  cloudPrefix: string;
  aqiTitle: string;
  retry: string;
  geoUnsupported: string;
  geoDenied: string;
  cachedOfflineNotice: string;
  fallbackOfflineNotice: string;
  footerAttribution: string;
  loadingWeather: string;
  currentLocationFallback: string;
  tempUnitGroup: string;
  langGroup: string;
}

const STRINGS: Record<AppLanguage, UiStrings> = {
  th: {
    searchPlaceholder: 'ค้นหาเมืองหรือจังหวัด...',
    searchLabel: 'ค้นหาเมืองหรือจังหวัด',
    clearSearch: 'ล้างคำค้นหา',
    useMyLocation: 'ใช้ตำแหน่งปัจจุบันของฉัน',
    featuredDestinations: 'จุดหมายยอดนิยม',
    searchResults: 'ผลการค้นหา',
    searchError: 'ไม่สามารถเชื่อมต่อระบบค้นหาเมืองได้ในขณะนี้',
    noSearchResults: (query: string) => `ไม่พบเมืองที่ตรงกับ “${query}”`,
    currentTag: 'ปัจจุบัน',
    saved: 'บันทึกแล้ว',
    saveCity: 'บันทึกเมือง',
    refreshWeather: 'รีเฟรชข้อมูลสภาพอากาศ',
    highShort: 'สูงสุด',
    lowShort: 'ต่ำสุด',
    feelsLikePrefix: 'รู้สึกเหมือน',
    hourlyTitle: 'พยากรณ์ราย 24 ชั่วโมง',
    rainChanceSuffix: (pct: number) => `โอกาสฝนตก ${pct}%`,
    scrollLeft: 'เลื่อนพยากรณ์รายชั่วโมงไปทางซ้าย',
    scrollRight: 'เลื่อนพยากรณ์รายชั่วโมงไปทางขวา',
    dailyTitle: 'พยากรณ์ล่วงหน้า 7 วัน',
    uvTitle: 'ดัชนี UV',
    peakPrefix: 'สูงสุด',
    windTitle: 'ลม',
    gustsLabel: (val: number, unit: string) => `ลมกระโชก ${val} ${unit}`,
    pressureLabel: (hpa: number) => `ความกดอากาศ ${hpa} hPa`,
    humidityTitle: 'ความชื้น',
    dewPointLabel: (temp: string) => `จุดน้ำค้างตอนนี้ ${temp}`,
    feelsLikeTitle: 'รู้สึกเหมือน',
    actualPrefix: 'อุณหภูมิจริง',
    visibilityTitle: 'ทัศนวิสัย',
    cloudPrefix: 'เมฆ',
    aqiTitle: 'คุณภาพอากาศ',
    retry: 'ลองใหม่',
    geoUnsupported: 'เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง — แสดงข้อมูลกรุงเทพมหานคร',
    geoDenied: 'ไม่ได้รับอนุญาตให้เข้าถึงตำแหน่ง — เปลี่ยนเป็นกรุงเทพมหานคร',
    cachedOfflineNotice: 'ไม่สามารถอัปเดตข้อมูลล่าสุดได้ — แสดงข้อมูลที่บันทึกไว้ก่อนหน้า',
    fallbackOfflineNotice: 'ไม่สามารถเชื่อมต่อ Open-Meteo ได้ในขณะนี้ — แสดงค่าประมาณการ',
    footerAttribution: 'ข้อมูลสภาพอากาศและคุณภาพอากาศโดย Open-Meteo',
    loadingWeather: 'กำลังโหลดข้อมูลสภาพอากาศ',
    currentLocationFallback: 'ตำแหน่งปัจจุบัน',
    tempUnitGroup: 'หน่วยอุณหภูมิ',
    langGroup: 'ภาษา',
  },
  en: {
    searchPlaceholder: 'Search city or region...',
    searchLabel: 'Search for a city',
    clearSearch: 'Clear search',
    useMyLocation: 'Use my current location',
    featuredDestinations: 'Featured destinations',
    searchResults: 'Search results',
    searchError: 'Unable to reach city search right now.',
    noSearchResults: (query: string) => `No matching cities found for “${query}”.`,
    currentTag: 'Current',
    saved: 'Saved',
    saveCity: 'Save city',
    refreshWeather: 'Refresh weather data',
    highShort: 'H',
    lowShort: 'L',
    feelsLikePrefix: 'Feels like',
    hourlyTitle: '24-Hour Forecast',
    rainChanceSuffix: (pct: number) => `${pct}% rain chance`,
    scrollLeft: 'Scroll hourly forecast left',
    scrollRight: 'Scroll hourly forecast right',
    dailyTitle: '7-Day Forecast',
    uvTitle: 'UV Index',
    peakPrefix: 'Peak',
    windTitle: 'Wind',
    gustsLabel: (val: number, unit: string) => `Gusts ${val} ${unit}`,
    pressureLabel: (hpa: number) => `Pressure ${hpa} hPa`,
    humidityTitle: 'Humidity',
    dewPointLabel: (temp: string) => `Dew point is ${temp} right now`,
    feelsLikeTitle: 'Feels Like',
    actualPrefix: 'Actual',
    visibilityTitle: 'Visibility',
    cloudPrefix: 'Cloud',
    aqiTitle: 'Air Quality',
    retry: 'Retry',
    geoUnsupported: 'Geolocation is not supported in this browser. Showing Bangkok, Thailand.',
    geoDenied: 'Location access was denied — switched to Bangkok, Thailand.',
    cachedOfflineNotice: 'Live update unavailable — displaying your last saved forecast.',
    fallbackOfflineNotice: 'Could not reach Open-Meteo right now — showing estimated conditions.',
    footerAttribution: 'Weather & Air Quality data provided by Open-Meteo',
    loadingWeather: 'Loading weather data',
    currentLocationFallback: 'Current Location',
    tempUnitGroup: 'Temperature unit',
    langGroup: 'Language',
  },
};

export function getUiStrings(lang: AppLanguage): UiStrings {
  return STRINGS[lang];
}

export function getCityDisplayName(city: CityLocation, lang: AppLanguage): string {
  if (lang === 'th' && city.nameTh) return city.nameTh;
  return city.name;
}

export function getCityRegionSubtitle(city: CityLocation, lang: AppLanguage): string {
  const name = getCityDisplayName(city, lang);
  const admin = lang === 'th' ? city.admin1Th || city.admin1 : city.admin1;
  const country = lang === 'th' ? city.countryTh || city.country : city.country;

  return [admin, country]
    .filter((part, idx, arr) => Boolean(part) && part !== name && arr.indexOf(part) === idx)
    .join(', ');
}

export function getCityCountryLabel(city: CityLocation, lang: AppLanguage): string {
  if (lang === 'th' && city.countryTh) return city.countryTh;
  return city.country;
}

export function getCityAdminLabel(city: CityLocation, lang: AppLanguage): string | undefined {
  const name = getCityDisplayName(city, lang);
  const admin = lang === 'th' ? city.admin1Th || city.admin1 : city.admin1;
  if (!admin || admin === name) return undefined;
  return admin;
}

export function containsThai(text: string): boolean {
  return /[\u0E00-\u0E7F]/.test(text);
}
