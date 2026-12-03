import { Calendar, Droplets } from 'lucide-react';
import type { AppLanguage, DailyForecastItem, TemperatureUnit } from '../types/weather';
import {
  computeRangeBarGeometry,
  formatTemp,
  formatWeekdayShort,
  getWeatherMeta,
} from '../utils/weather';
import { getUiStrings } from '../utils/i18n';
import { LiquidGlassCard } from './LiquidGlassCard';
import { WeatherIcon } from './WeatherIcon';

interface DailyForecastProps {
  daily: DailyForecastItem[];
  currentTempC: number;
  unit: TemperatureUnit;
  language: AppLanguage;
}

export function DailyForecast({ daily, currentTempC, unit, language }: DailyForecastProps) {
  const t = getUiStrings(language);
  const weekMin = Math.min(...daily.map((d) => d.tempMinC));
  const weekMax = Math.max(...daily.map((d) => d.tempMaxC));
  const weekSpan = Math.max(0.1, weekMax - weekMin);
  const currentDotPct = Math.max(
    2,
    Math.min(98, ((currentTempC - weekMin) / weekSpan) * 100),
  );

  return (
    <LiquidGlassCard
      ariaLabel={t.dailyTitle}
      testId="daily-forecast-card"
      className="flex h-full flex-col p-5 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-white/70" aria-hidden="true" />
          <h2 className="text-sm font-semibold tracking-wide text-white/90">
            {t.dailyTitle}
          </h2>
        </div>
        <span className="text-xs text-white/55 tabular-nums">
          {formatTemp(weekMin, unit)} – {formatTemp(weekMax, unit)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between divide-y divide-white/10">
        {daily.map((day, idx) => {
          const bar = computeRangeBarGeometry(day.tempMinC, day.tempMaxC, weekMin, weekMax);
          const weekday = formatWeekdayShort(day.dateIso, idx, language);
          const meta = getWeatherMeta(day.weatherCode, language);

          return (
            <div
              key={day.dateIso}
              data-testid="daily-forecast-row"
              className="grid grid-cols-[62px_40px_42px_36px_1fr_36px] items-center gap-2 py-3 first:pt-1 last:pb-0 sm:gap-3"
            >
              <span
                className={`text-sm font-medium ${
                  idx === 0 ? 'text-white' : 'text-white/85'
                }`}
              >
                {weekday}
              </span>

              <div className="flex items-center justify-center" title={meta.label}>
                <WeatherIcon
                  weatherCode={day.weatherCode}
                  isDay
                  size={30}
                  animated={false}
                  language={language}
                />
              </div>

              <span className="flex items-center justify-end gap-0.5 text-xs font-medium text-sky-300 tabular-nums">
                {day.precipitationProbabilityMax >= 15 ? (
                  <>
                    <Droplets className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{Math.round(day.precipitationProbabilityMax)}%</span>
                  </>
                ) : (
                  <span className="text-white/30">—</span>
                )}
              </span>

              <span className="text-right text-sm font-medium text-white/65 tabular-nums">
                {formatTemp(day.tempMinC, unit)}
              </span>

              {/* Global-scaled gradient temperature range bar */}
              <div className="relative h-1.5 w-full overflow-visible rounded-full bg-white/14">
                <div
                  className="absolute top-0 bottom-0 rounded-full"
                  style={{
                    left: `${bar.leftPct}%`,
                    width: `${bar.widthPct}%`,
                    background:
                      'linear-gradient(90deg, #38BDF8 0%, #34D399 45%, #FBBF24 78%, #FB923C 100%)',
                  }}
                />
                {idx === 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-900/60 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                    style={{ left: `${currentDotPct}%` }}
                  />
                )}
              </div>

              <span className="text-right text-sm font-semibold text-white tabular-nums">
                {formatTemp(day.tempMaxC, unit)}
              </span>
            </div>
          );
        })}
      </div>
    </LiquidGlassCard>
  );
}
