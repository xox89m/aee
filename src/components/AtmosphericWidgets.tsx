import {
  Droplets,
  Eye,
  Sun,
  Thermometer,
  Wind,
  Activity,
} from 'lucide-react';
import type { AppLanguage, TemperatureUnit, WeatherBundle } from '../types/weather';
import {
  calculateDewPointC,
  formatTemp,
  formatVisibility,
  formatWindSpeed,
  getAqiCategory,
  getCompassDirection,
  getFeelsLikeDeltaText,
  getHumidityComfort,
  getUvCategory,
} from '../utils/weather';
import { getUiStrings } from '../utils/i18n';
import { LiquidGlassCard } from './LiquidGlassCard';

interface AtmosphericWidgetsProps {
  weather: WeatherBundle;
  unit: TemperatureUnit;
  language: AppLanguage;
}

export function AtmosphericWidgets({ weather, unit, language }: AtmosphericWidgetsProps) {
  const { current, airQuality, daily } = weather;
  const t = getUiStrings(language);

  // 1. UV Index
  const uvValue = Number(current.uvIndex.toFixed(1));
  const uvMaxToday = daily[0]?.uvIndexMax ?? uvValue;
  const uvInfo = getUvCategory(uvValue, language);

  // 2. Wind & Compass
  const wind = formatWindSpeed(current.windSpeedKmh, unit, language);
  const gusts = formatWindSpeed(current.windGustsKmh, unit, language);
  const cardinal = getCompassDirection(current.windDirectionDeg, language);
  const compassLabels =
    language === 'th'
      ? { n: 'น', e: 'ตอ', s: 'ต', w: 'ตต' }
      : { n: 'N', e: 'E', s: 'S', w: 'W' };

  // 3. Humidity & Dew Point
  const dewPointC = calculateDewPointC(current.temperatureC, current.humidity);
  const comfort = getHumidityComfort(current.humidity, language);

  // 4. Feels Like
  const feelsDeltaText = getFeelsLikeDeltaText(
    current.temperatureC,
    current.feelsLikeC,
    current.humidity,
    current.windSpeedKmh,
    unit,
    language,
  );
  const thermalDeltaPct = Math.max(
    8,
    Math.min(92, 50 + (current.feelsLikeC - current.temperatureC) * 7),
  );

  // 5. Visibility
  const visibility = formatVisibility(current.visibilityMeters, unit, language);
  const visPct = Math.max(8, Math.min(100, (current.visibilityMeters / 20000) * 100));

  // 6. Air Quality (AQI)
  const aqiInfo = getAqiCategory(airQuality.usAqi, language);

  return (
    <div
      data-testid="atmospheric-widgets-grid"
      className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
    >
      {/* 1. UV Index */}
      <LiquidGlassCard ariaLabel={t.uvTitle} testId="widget-uv" className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Sun className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {t.uvTitle}
            </span>
            <span className="text-xs text-white/55 tabular-nums">
              {t.peakPrefix} {Math.round(uvMaxToday)}
            </span>
          </div>

          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="tabular-nums text-3xl font-semibold text-white">
                {uvValue}
              </span>
              <span className="text-sm font-medium text-white/85">{uvInfo.label}</span>
            </div>

            <div className="relative mt-3.5 h-1.5 w-full rounded-full bg-white/15">
              <div
                className="h-full w-full rounded-full opacity-90"
                style={{
                  background:
                    'linear-gradient(90deg, #34D399 0%, #FACC15 35%, #FB923C 65%, #F43F5E 85%, #C084FC 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900/70 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                style={{ left: `${uvInfo.percent}%` }}
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-white/70">{uvInfo.advice}</p>
        </div>
      </LiquidGlassCard>

      {/* 2. Wind Speed & Compass */}
      <LiquidGlassCard ariaLabel={t.windTitle} testId="widget-wind" className="p-5">
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Wind className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              {t.windTitle}
            </span>
            <span className="truncate text-xs font-medium text-white/75 tabular-nums">
              {cardinal} {Math.round(current.windDirectionDeg)}°
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span className="tabular-nums text-3xl font-semibold text-white">
                  {wind.value}
                </span>
                <span className="whitespace-nowrap text-xs font-medium text-white/70 sm:text-sm">
                  {wind.unitLabel}
                </span>
              </div>
              <p className="mt-1.5 whitespace-nowrap text-xs text-white/65 tabular-nums">
                {t.gustsLabel(gusts.value, gusts.unitLabel)}
              </p>
            </div>

            {/* Precision SVG Glass Compass Rose */}
            <div className="relative flex h-[74px] w-[74px] shrink-0 items-center justify-center">
              <svg
                width="74"
                height="74"
                viewBox="0 0 80 80"
                fill="none"
                role="img"
                aria-label={
                  language === 'th'
                    ? `ทิศทางลม ${cardinal} ${Math.round(current.windDirectionDeg)} องศา`
                    : `Wind blowing from ${cardinal} at ${Math.round(current.windDirectionDeg)} degrees`
                }
              >
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.2"
                  fill="rgba(255,255,255,0.05)"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="29"
                  stroke="rgba(255,255,255,0.12)"
                  strokeDasharray="2 4"
                  strokeWidth="1"
                />
                <text x="40" y="13" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="8" fontWeight="600">
                  {compassLabels.n}
                </text>
                <text x="68" y="43" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="7.5" fontWeight="500">
                  {compassLabels.e}
                </text>
                <text x="40" y="73" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="8" fontWeight="500">
                  {compassLabels.s}
                </text>
                <text x="12" y="43" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="7.5" fontWeight="500">
                  {compassLabels.w}
                </text>
                <g
                  style={{
                    transformOrigin: '40px 40px',
                    transform: `rotate(${current.windDirectionDeg}deg)`,
                    transition: 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <line
                    x1="40"
                    y1="57"
                    x2="40"
                    y2="20"
                    stroke="#7DD3FC"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <polygon points="40,16 35.5,25 44.5,25" fill="#FFFFFF" />
                  <circle cx="40" cy="40" r="3.5" fill="#FFFFFF" />
                </g>
              </svg>
            </div>
          </div>

          <p className="text-xs text-white/65 tabular-nums">
            {t.pressureLabel(Math.round(current.pressureHpa))}
          </p>
        </div>
      </LiquidGlassCard>

      {/* 3. Humidity */}
      <LiquidGlassCard ariaLabel={t.humidityTitle} testId="widget-humidity" className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Droplets className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              {t.humidityTitle}
            </span>
            <span className="truncate text-xs text-white/60">{comfort}</span>
          </div>

          <div>
            <div className="flex items-baseline gap-1">
              <span className="tabular-nums text-3xl font-semibold text-white">
                {Math.round(current.humidity)}
              </span>
              <span className="text-lg font-medium text-white/75">%</span>
            </div>

            <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.max(4, current.humidity))}%`,
                  background: 'linear-gradient(90deg, #38BDF8 0%, #22D3EE 60%, #818CF8 100%)',
                }}
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-white/70 tabular-nums">
            {t.dewPointLabel(formatTemp(dewPointC, unit))}
          </p>
        </div>
      </LiquidGlassCard>

      {/* 4. Feels Like */}
      <LiquidGlassCard ariaLabel={t.feelsLikeTitle} testId="widget-feels-like" className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Thermometer className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
              {t.feelsLikeTitle}
            </span>
            <span className="whitespace-nowrap text-xs text-white/60 tabular-nums">
              {t.actualPrefix} {formatTemp(current.temperatureC, unit)}
            </span>
          </div>

          <div>
            <span className="tabular-nums text-3xl font-semibold text-white">
              {formatTemp(current.feelsLikeC, unit)}
            </span>

            <div className="relative mt-3.5 h-1.5 w-full rounded-full bg-white/15">
              <div
                className="h-full w-full rounded-full opacity-80"
                style={{
                  background: 'linear-gradient(90deg, #60A5FA 0%, #94A3B8 50%, #FB923C 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900/70 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                style={{ left: `${thermalDeltaPct}%` }}
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-white/70">{feelsDeltaText}</p>
        </div>
      </LiquidGlassCard>

      {/* 5. Visibility */}
      <LiquidGlassCard ariaLabel={t.visibilityTitle} testId="widget-visibility" className="p-5">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Eye className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
              {t.visibilityTitle}
            </span>
            <span className="whitespace-nowrap text-xs text-white/60 tabular-nums">
              {t.cloudPrefix} {Math.round(current.cloudCover)}%
            </span>
          </div>

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="tabular-nums text-3xl font-semibold text-white">
                {visibility.value}
              </span>
              <span className="text-base font-medium text-white/75">{visibility.unitLabel}</span>
            </div>

            <div className="mt-3.5 flex gap-1">
              {[20, 40, 60, 80, 100].map((step) => (
                <span
                  key={step}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    visPct >= step - 12 ? 'bg-sky-300/90' : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="text-xs leading-relaxed text-white/70">{visibility.description}</p>
        </div>
      </LiquidGlassCard>

      {/* 6. Air Quality (AQI) */}
      <LiquidGlassCard ariaLabel={t.aqiTitle} testId="widget-aqi" className="p-5">
        <div className="flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70">
              <Activity className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              {t.aqiTitle}
            </span>
            <span className={`truncate text-xs font-semibold ${aqiInfo.toneClass}`}>
              {aqiInfo.label}
            </span>
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="tabular-nums text-3xl font-semibold text-white">
                {airQuality.usAqi}
              </span>
              <span className="text-xs font-medium text-white/60">US AQI</span>
            </div>

            <div className="relative mt-3 h-1.5 w-full rounded-full bg-white/15">
              <div
                className="h-full w-full rounded-full opacity-90"
                style={{
                  background:
                    'linear-gradient(90deg, #34D399 0%, #FACC15 30%, #FB923C 55%, #F43F5E 78%, #A855F7 100%)',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900/70 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                style={{ left: `${aqiInfo.percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-white/70 tabular-nums">
            <span>PM2.5 {airQuality.pm25}</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span>PM10 {airQuality.pm10}</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span>O₃ {airQuality.ozone}</span>
          </div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
