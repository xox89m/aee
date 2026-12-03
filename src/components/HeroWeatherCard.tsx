import { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, RefreshCw, Sunrise, Sunset } from 'lucide-react';
import type { AppLanguage, TemperatureUnit, WeatherBundle } from '../types/weather';
import {
  formatIsoClockShort,
  formatLocalClock,
  formatTemp,
  getWeatherMeta,
} from '../utils/weather';
import {
  getCityDisplayName,
  getCityRegionSubtitle,
  getUiStrings,
} from '../utils/i18n';
import { LiquidGlassCard } from './LiquidGlassCard';
import { WeatherIcon } from './WeatherIcon';

interface HeroWeatherCardProps {
  weather: WeatherBundle;
  unit: TemperatureUnit;
  language: AppLanguage;
  isSaved: boolean;
  onToggleSave: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function HeroWeatherCard({
  weather,
  unit,
  language,
  isSaved,
  onToggleSave,
  onRefresh,
  isRefreshing,
}: HeroWeatherCardProps) {
  const [now, setNow] = useState(() => new Date());
  const t = getUiStrings(language);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const clock = formatLocalClock(now, weather.timezone, language);
  const meta = getWeatherMeta(weather.current.weatherCode, language);
  const today = weather.daily[0];
  const cityTitle = getCityDisplayName(weather.location, language);
  const regionSub = getCityRegionSubtitle(weather.location, language);

  return (
    <LiquidGlassCard
      ariaLabel={language === 'th' ? 'สรุปสภาพอากาศปัจจุบัน' : 'Current weather summary'}
      testId="hero-weather-card"
      className="p-6 sm:p-8 lg:p-9"
    >
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        {/* Left: Location, live local clock, condition, and H/L */}
        <div className="min-w-0 flex-1 space-y-5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <h1 className="min-w-0 truncate text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                {cityTitle}
              </h1>

              {/* Subtle glass utility controls */}
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleSave}
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved
                      ? language === 'th'
                        ? `ลบ ${cityTitle} ออกจากรายการที่บันทึก`
                        : `Remove ${cityTitle} from saved cities`
                      : language === 'th'
                        ? `บันทึกเมือง ${cityTitle}`
                        : `Save ${cityTitle}`
                  }
                  className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-3 text-xs font-medium text-white/90 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white/80 sm:px-3.5"
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
                      <span>{t.saved}</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                      <span>{t.saveCity}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={isRefreshing}
                  aria-label={t.refreshWeather}
                  title={t.refreshWeather}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/85 transition-colors hover:bg-white/20 hover:text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-white/80"
                >
                  <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/75">
              {regionSub && <span>{regionSub}</span>}
              {regionSub && <span aria-hidden="true">·</span>}
              <span>{clock.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <time className="tabular-nums font-medium text-white/95" data-testid="live-local-time">
                {clock.time}
              </time>
            </p>
          </div>

          {/* Condition badge + High/Low + Sunrise/Sunset */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
            <span
              data-testid="hero-condition-badge"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-3.5 py-1.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
            >
              {meta.label}
            </span>

            {today && (
              <div className="flex items-center gap-3 text-sm font-medium text-white/85 tabular-nums">
                <span>
                  {t.highShort}: {formatTemp(today.tempMaxC, unit)}
                </span>
                <span className="text-white/40" aria-hidden="true">·</span>
                <span>
                  {t.lowShort}: {formatTemp(today.tempMinC, unit)}
                </span>
              </div>
            )}

            {today && (
              <div className="flex items-center gap-4 text-xs text-white/70 tabular-nums sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Sunrise className="h-4 w-4 text-amber-300/90" aria-hidden="true" />
                  <span>{formatIsoClockShort(today.sunriseIso, language)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sunset className="h-4 w-4 text-orange-300/90" aria-hidden="true" />
                  <span>{formatIsoClockShort(today.sunsetIso, language)}</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Hero Temperature + Custom Sleek Animated SVG Icon */}
        <div className="flex items-center justify-between gap-6 border-t border-white/12 pt-5 sm:justify-start lg:justify-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
          <div className="flex flex-col">
            <span
              data-testid="hero-temperature"
              className="tabular-nums text-7xl font-semibold tracking-tighter text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.28)] sm:text-[86px] sm:leading-none"
            >
              {formatTemp(weather.current.temperatureC, unit)}
            </span>
            <span className="mt-2 text-sm text-white/75 tabular-nums">
              {t.feelsLikePrefix} {formatTemp(weather.current.feelsLikeC, unit)}
            </span>
          </div>

          <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] sm:h-32 sm:w-32">
            <WeatherIcon
              weatherCode={weather.current.weatherCode}
              isDay={weather.current.isDay}
              size={104}
              animated
              language={language}
            />
          </div>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
