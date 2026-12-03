import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Droplets } from 'lucide-react';
import type { AppLanguage, HourlyForecastItem, TemperatureUnit } from '../types/weather';
import { formatHourLabel, formatTemp, getWeatherMeta } from '../utils/weather';
import { getUiStrings } from '../utils/i18n';
import { LiquidGlassCard } from './LiquidGlassCard';
import { WeatherIcon } from './WeatherIcon';

interface HourlyForecastProps {
  hourly: HourlyForecastItem[];
  unit: TemperatureUnit;
  language: AppLanguage;
}

export function HourlyForecast({ hourly, unit, language }: HourlyForecastProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const t = getUiStrings(language);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = direction === 'right' ? 320 : -320;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const activeItem = hourly[selectedIndex] ?? hourly[0];
  const activeMeta = activeItem ? getWeatherMeta(activeItem.weatherCode, language) : null;

  return (
    <LiquidGlassCard
      ariaLabel={t.hourlyTitle}
      testId="hourly-forecast-card"
      interactive={false}
      className="p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-white/70" aria-hidden="true" />
          <h2 className="text-sm font-semibold tracking-wide text-white/90">
            {t.hourlyTitle}
          </h2>
          {activeItem && activeMeta && (
            <span className="hidden text-xs text-white/65 sm:inline">
              · {formatHourLabel(activeItem.timeIso, selectedIndex, language)}: {activeMeta.label},{' '}
              {t.rainChanceSuffix(Math.round(activeItem.precipitationProbability))}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={t.scrollLeft}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/18 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-white/80"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={t.scrollRight}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/18 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-white/80"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="glass-scroll flex gap-2.5 overflow-x-auto pb-2"
        data-testid="hourly-scroll-strip"
      >
        {hourly.map((hour, index) => {
          const isSelected = index === selectedIndex;
          const label = formatHourLabel(hour.timeIso, index, language);
          return (
            <button
              key={hour.timeIso}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-pressed={isSelected}
              className={`group flex min-w-[78px] shrink-0 flex-col items-center justify-between gap-2 rounded-2xl border px-3 py-3.5 transition-all focus-visible:outline-2 focus-visible:outline-white/80 ${
                isSelected
                  ? 'border-white/40 bg-white/18 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)]'
                  : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/10'
              }`}
            >
              <span
                className={`whitespace-nowrap text-xs font-medium tabular-nums ${
                  isSelected ? 'text-white' : 'text-white/75'
                }`}
              >
                {label}
              </span>

              <WeatherIcon
                weatherCode={hour.weatherCode}
                isDay={hour.isDay}
                size={34}
                animated={isSelected}
                language={language}
              />

              <span className="flex h-4 items-center gap-0.5 text-[11px] font-medium text-sky-300 tabular-nums">
                {hour.precipitationProbability > 0 ? (
                  <>
                    <Droplets className="h-3 w-3" aria-hidden="true" />
                    <span>{Math.round(hour.precipitationProbability)}%</span>
                  </>
                ) : (
                  <span className="text-white/35">—</span>
                )}
              </span>

              <span className="text-base font-semibold text-white tabular-nums">
                {formatTemp(hour.temperatureC, unit)}
              </span>
            </button>
          );
        })}
      </div>
    </LiquidGlassCard>
  );
}
