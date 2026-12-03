import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, MapPin, RotateCcw } from 'lucide-react';
import type { AppLanguage, CityLocation, TemperatureUnit, WeatherBundle } from './types/weather';
import { fetchWeatherBundle, reverseLookupCity } from './services/openMeteo';
import {
  DEFAULT_BANGKOK_LOCATION,
  buildFallbackWeather,
  formatLocalClock,
  loadCachedWeather,
  loadUserPreferences,
  resolveAmbientTheme,
  saveCachedWeather,
  saveUserPreferences,
} from './utils/weather';
import { getCityDisplayName, getUiStrings } from './utils/i18n';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { TopBar } from './components/TopBar';
import { HeroWeatherCard } from './components/HeroWeatherCard';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { AtmosphericWidgets } from './components/AtmosphericWidgets';
import { LiquidGlassCard } from './components/LiquidGlassCard';

function DashboardSkeleton({ label }: { label: string }) {
  return (
    <div className="space-y-5 animate-pulse" aria-busy="true" aria-label={label}>
      <LiquidGlassCard interactive={false} className="h-[220px] p-8">
        <div className="flex h-full flex-col justify-between">
          <div className="space-y-3">
            <div className="h-9 w-52 rounded-xl bg-white/15" />
            <div className="h-4 w-72 rounded-lg bg-white/10" />
          </div>
          <div className="h-10 w-64 rounded-full bg-white/10" />
        </div>
      </LiquidGlassCard>
      <LiquidGlassCard interactive={false} className="h-[176px] p-6">
        <div className="h-4 w-36 rounded-lg bg-white/15" />
        <div className="mt-4 flex gap-3 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="h-24 w-[78px] shrink-0 rounded-2xl bg-white/10" />
          ))}
        </div>
      </LiquidGlassCard>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <LiquidGlassCard interactive={false} className="h-[430px] p-6">
            <div className="space-y-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-9 w-full rounded-xl bg-white/10" />
              ))}
            </div>
          </LiquidGlassCard>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <LiquidGlassCard key={i} interactive={false} className="h-[205px] p-5">
              <div className="h-4 w-24 rounded bg-white/15" />
              <div className="mt-6 h-8 w-20 rounded bg-white/15" />
              <div className="mt-6 h-2 w-full rounded bg-white/10" />
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const initialPrefs = useMemo(
    () => loadUserPreferences(typeof window !== 'undefined' ? window.localStorage : undefined),
    [],
  );

  const [unit, setUnit] = useState<TemperatureUnit>(initialPrefs.unit);
  const [language, setLanguage] = useState<AppLanguage>(initialPrefs.language);
  const [selectedLocation, setSelectedLocation] = useState<CityLocation>(initialPrefs.lastLocation);
  const [savedLocations, setSavedLocations] = useState<CityLocation[]>(initialPrefs.savedLocations);
  const [weather, setWeather] = useState<WeatherBundle | null>(() =>
    loadCachedWeather(
      initialPrefs.lastLocation.id,
      typeof window !== 'undefined' ? window.localStorage : undefined,
    ),
  );
  const [isLoading, setIsLoading] = useState<boolean>(!weather);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [errorKind, setErrorKind] = useState<'cached' | 'fallback' | null>(null);
  const [geoNoticeKind, setGeoNoticeKind] = useState<'unsupported' | 'denied' | null>(null);

  const t = getUiStrings(language);
  const hasAutoLocatedRef = useRef(false);
  const activeFetchAbortRef = useRef<AbortController | null>(null);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Persist user preferences in localStorage
  useEffect(() => {
    saveUserPreferences(
      {
        unit,
        language,
        lastLocation: selectedLocation,
        savedLocations,
      },
      window.localStorage,
    );
  }, [unit, language, selectedLocation, savedLocations]);

  const loadWeatherForLocation = useCallback(async (location: CityLocation, silent = false) => {
    activeFetchAbortRef.current?.abort();
    const controller = new AbortController();
    activeFetchAbortRef.current = controller;

    const cached = loadCachedWeather(location.id, window.localStorage);
    if (!silent) {
      if (cached) {
        setWeather(cached);
        setIsRefreshing(true);
        setIsLoading(false);
      } else {
        setIsLoading(true);
      }
    } else {
      setIsRefreshing(true);
    }

    setErrorKind(null);

    try {
      const fresh = await fetchWeatherBundle(location, controller.signal);
      if (controller.signal.aborted) return;
      setWeather(fresh);
      saveCachedWeather(fresh, window.localStorage);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      if (cached) {
        setWeather(cached);
        setErrorKind('cached');
      } else {
        const fallback = buildFallbackWeather(location);
        setWeather(fallback);
        setErrorKind('fallback');
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  // Fetch weather whenever selected location changes
  useEffect(() => {
    void loadWeatherForLocation(selectedLocation, false);
    return () => {
      activeFetchAbortRef.current?.abort();
    };
  }, [selectedLocation, loadWeatherForLocation]);

  // Browser Geolocation request (automatic on first load if no custom city saved, or manual button)
  const requestBrowserLocation = useCallback(
    (isAutoInit: boolean) => {
      if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
        if (!isAutoInit) {
          setGeoNoticeKind('unsupported');
          setSelectedLocation(DEFAULT_BANGKOK_LOCATION);
        }
        return;
      }

      setIsLocating(true);
      setGeoNoticeKind(null);

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const resolvedCity = await reverseLookupCity(latitude, longitude, language);
            setSelectedLocation(resolvedCity);
          } finally {
            setIsLocating(false);
          }
        },
        () => {
          setIsLocating(false);
          if (!isAutoInit) {
            setGeoNoticeKind('denied');
            setSelectedLocation(DEFAULT_BANGKOK_LOCATION);
          }
        },
        {
          enableHighAccuracy: false,
          timeout: 6000,
          maximumAge: 300_000,
        },
      );
    },
    [language],
  );

  // Attempt geolocation once on very first visit when user has no stored preference yet
  useEffect(() => {
    if (hasAutoLocatedRef.current) return;
    hasAutoLocatedRef.current = true;
    const hasStoredPrefs = Boolean(window.localStorage.getItem('aether_weather_prefs_v1'));
    if (!hasStoredPrefs) {
      requestBrowserLocation(true);
    }
  }, [requestBrowserLocation]);

  const handleSelectCity = (city: CityLocation) => {
    setGeoNoticeKind(null);
    setSelectedLocation(city);
  };

  const isCurrentCitySaved = useMemo(
    () =>
      savedLocations.some(
        (loc) =>
          loc.id === selectedLocation.id ||
          (Math.abs(loc.latitude - selectedLocation.latitude) < 0.05 &&
            Math.abs(loc.longitude - selectedLocation.longitude) < 0.05),
      ),
    [savedLocations, selectedLocation],
  );

  const handleToggleSaveCity = () => {
    setSavedLocations((prev) => {
      if (isCurrentCitySaved) {
        const filtered = prev.filter(
          (loc) =>
            loc.id !== selectedLocation.id &&
            !(
              Math.abs(loc.latitude - selectedLocation.latitude) < 0.05 &&
              Math.abs(loc.longitude - selectedLocation.longitude) < 0.05
            ),
        );
        return filtered.length > 0 ? filtered : prev;
      }
      return [selectedLocation, ...prev].slice(0, 6);
    });
  };

  const ambientTheme = useMemo(() => {
    if (!weather) return 'sunny-day';
    const { hour24 } = formatLocalClock(new Date(), weather.timezone, language);
    return resolveAmbientTheme(weather.current.weatherCode, weather.current.isDay, hour24);
  }, [weather, language]);

  const noticeText =
    errorKind === 'cached'
      ? t.cachedOfflineNotice
      : errorKind === 'fallback'
        ? t.fallbackOfflineNotice
        : geoNoticeKind === 'unsupported'
          ? t.geoUnsupported
          : geoNoticeKind === 'denied'
            ? t.geoDenied
            : null;

  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-hidden pb-12 text-white">
      <AmbientBackdrop theme={ambientTheme} />

      <TopBar
        unit={unit}
        onUnitChange={setUnit}
        language={language}
        onLanguageChange={setLanguage}
        onSelectCity={handleSelectCity}
        onLocateMe={() => requestBrowserLocation(false)}
        isLocating={isLocating}
        currentCityId={selectedLocation.id}
      />

      <main className="relative z-10 mx-auto mt-3 w-full max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
        {/* Saved Cities Quick-Switch Bar */}
        {savedLocations.length > 0 && (
          <nav
            aria-label={language === 'th' ? 'เมืองที่บันทึกไว้' : 'Saved cities'}
            className="glass-scroll flex items-center gap-2 overflow-x-auto pb-1"
          >
            {savedLocations.map((city) => {
              const isActive =
                city.id === selectedLocation.id ||
                (Math.abs(city.latitude - selectedLocation.latitude) < 0.05 &&
                  Math.abs(city.longitude - selectedLocation.longitude) < 0.05);
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleSelectCity(city)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-white/80 ${
                    isActive
                      ? 'border-white/40 bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]'
                      : 'border-white/15 bg-slate-950/25 text-white/75 hover:border-white/30 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  <span>{getCityDisplayName(city, language)}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Contextual Notice / Error Recovery Banner */}
        {noticeText && (
          <div
            role="status"
            className="liquid-glass-control flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-white/90"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>{noticeText}</span>
            </span>
            {errorKind && (
              <button
                type="button"
                onClick={() => void loadWeatherForLocation(selectedLocation, false)}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 text-xs font-medium text-white transition-colors hover:bg-white/25"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.retry}
              </button>
            )}
          </div>
        )}

        {isLoading || !weather ? (
          <DashboardSkeleton label={t.loadingWeather} />
        ) : (
          <div className="space-y-5">
            {/* Band 1: Hero Weather Card */}
            <HeroWeatherCard
              weather={weather}
              unit={unit}
              language={language}
              isSaved={isCurrentCitySaved}
              onToggleSave={handleToggleSaveCity}
              onRefresh={() => void loadWeatherForLocation(selectedLocation, true)}
              isRefreshing={isRefreshing}
            />

            {/* Band 2: 24-Hour Horizontal Glass Strip */}
            <HourlyForecast hourly={weather.hourly} unit={unit} language={language} />

            {/* Band 3: 7-Day Forecast + 6 Atmospheric Bento Widgets */}
            <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <DailyForecast
                  daily={weather.daily}
                  currentTempC={weather.current.temperatureC}
                  unit={unit}
                  language={language}
                />
              </div>

              <div className="lg:col-span-7">
                <AtmosphericWidgets weather={weather} unit={unit} language={language} />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 mx-auto mt-10 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 text-xs text-white/50 sm:px-6 lg:px-8">
        <span>{t.footerAttribution}</span>
        {weather && (
          <span className="tabular-nums">
            {Math.abs(weather.location.latitude).toFixed(2)}°
            {weather.location.latitude >= 0 ? 'N' : 'S'},{' '}
            {Math.abs(weather.location.longitude).toFixed(2)}°
            {weather.location.longitude >= 0 ? 'E' : 'W'} · {weather.timezone}
          </span>
        )}
      </footer>
    </div>
  );
}
