import { useId } from 'react';
import type { AppLanguage } from '../types/weather';
import { getWeatherMeta } from '../utils/weather';

interface WeatherIconProps {
  weatherCode: number;
  isDay: boolean;
  size?: number;
  animated?: boolean;
  className?: string;
  language?: AppLanguage;
}

export function WeatherIcon({
  weatherCode,
  isDay,
  size = 48,
  animated = true,
  className = '',
  language = 'th',
}: WeatherIconProps) {
  const uid = useId().replace(/:/g, '');
  const { kind, label } = getWeatherMeta(weatherCode, language);

  const sunGrad = `sun-${uid}`;
  const moonGrad = `moon-${uid}`;
  const cloudGrad = `cloud-${uid}`;
  const cloudDarkGrad = `cloud-dark-${uid}`;
  const dropGrad = `drop-${uid}`;
  const boltGrad = `bolt-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label={label}
      className={`shrink-0 overflow-visible ${className}`}
    >
      <defs>
        <radialGradient id={sunGrad} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF6C4" />
          <stop offset="52%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>

        <linearGradient id={moonGrad} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        <linearGradient id={cloudGrad} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="60%" stopColor="#E2E8F0" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.84" />
        </linearGradient>

        <linearGradient id={cloudDarkGrad} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#64748B" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id={dropGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        <linearGradient id={boltGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* CLEAR DAY */}
      {kind === 'clear' && isDay && (
        <g>
          <circle cx="32" cy="32" r="21" fill={`url(#${sunGrad})`} opacity="0.22" />
          <g className={animated ? 'svg-sun-spin' : ''}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <line
                key={angle}
                x1="32"
                y1="7"
                x2="32"
                y2="13"
                stroke="#FDE68A"
                strokeWidth="2.6"
                strokeLinecap="round"
                transform={`rotate(${angle} 32 32)`}
              />
            ))}
          </g>
          <circle cx="32" cy="32" r="14" fill={`url(#${sunGrad})`} />
          <circle cx="28" cy="27" r="4.5" fill="#FFFFFF" opacity="0.35" />
        </g>
      )}

      {/* CLEAR NIGHT */}
      {kind === 'clear' && !isDay && (
        <g>
          <circle cx="32" cy="32" r="20" fill="#818CF8" opacity="0.16" />
          <path
            d="M39.5 16.5C31.2 17.4 24.8 24.4 24.8 33C24.8 42.1 32.2 49.5 41.3 49.5C44.4 49.5 47.3 48.6 49.8 47.1C46.5 51.3 41.4 54 35.6 54C25.4 54 17.2 45.8 17.2 35.6C17.2 25.9 24.7 17.9 34.3 17.2C36.1 17.1 37.8 16.2 39.5 16.5Z"
            fill={`url(#${moonGrad})`}
          />
          <circle cx="45" cy="20" r="1.8" fill="#E0E7FF" className={animated ? 'animate-star-twinkle' : ''} />
          <circle cx="51" cy="28" r="1.2" fill="#BAE6FD" />
          <circle cx="20" cy="18" r="1.3" fill="#E0E7FF" />
        </g>
      )}

      {/* PARTLY CLOUDY */}
      {kind === 'partly-cloudy' && (
        <g>
          {isDay ? (
            <g>
              <circle cx="40" cy="23" r="13" fill={`url(#${sunGrad})`} opacity="0.24" />
              <circle cx="40" cy="23" r="9.5" fill={`url(#${sunGrad})`} />
            </g>
          ) : (
            <path
              d="M44 13C38.8 13.8 34.8 18.2 34.8 23.6C34.8 29.4 39.5 34 45.3 34C47.5 34 49.5 33.3 51.2 32.1C49 34.8 45.7 36.5 42 36.5C35.6 36.5 30.5 31.4 30.5 25C30.5 19 35.1 14 41 13.5C42 13.4 43 12.9 44 13Z"
              fill={`url(#${moonGrad})`}
            />
          )}
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M21 47H45C50 47 54 43.2 54 38.4C54 33.9 50.5 30.2 46 29.8C44.5 24 39.2 19.8 32.9 19.8C25.5 19.8 19.5 25.6 19.2 32.8C15.1 33.5 12 37 12 41.2C12 44.4 16 47 21 47Z"
              fill={`url(#${cloudGrad})`}
            />
            <path
              d="M23 32C24.4 26.8 29 23.2 34.2 23.6"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </g>
        </g>
      )}

      {/* CLOUDY / OVERCAST */}
      {kind === 'cloudy' && (
        <g>
          <path
            d="M26 39H49C53.4 39 57 35.6 57 31.4C57 27.4 53.9 24.2 50 23.8C48.7 18.8 44.1 15.2 38.6 15.2C32.2 15.2 27 20.1 26.7 26.4C23.1 27 20.5 30 20.5 33.6C20.5 36.6 22.9 39 26 39Z"
            fill={`url(#${cloudDarkGrad})`}
            opacity="0.82"
          />
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M17 48H43C48 48 52 44.1 52 39.3C52 34.8 48.5 31.1 44 30.7C42.5 24.9 37.2 20.8 30.9 20.8C23.5 20.8 17.5 26.6 17.2 33.8C13.1 34.5 10 38 10 42.2C10 45.4 13.1 48 17 48Z"
              fill={`url(#${cloudGrad})`}
            />
          </g>
        </g>
      )}

      {/* FOG / MIST */}
      {kind === 'fog' && (
        <g>
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M18 37H45C49.5 37 53 33.6 53 29.3C53 25.3 49.8 22 45.8 21.6C44.4 16.6 39.7 13 34.2 13C27.6 13 22.3 18.2 22 24.6C18.3 25.2 15.5 28.3 15.5 32C15.5 34.8 16.6 37 18 37Z"
              fill={`url(#${cloudGrad})`}
            />
          </g>
          <line x1="14" y1="43" x2="50" y2="43" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <line x1="19" y1="49" x2="45" y2="49" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <line x1="24" y1="55" x2="40" y2="55" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        </g>
      )}

      {/* DRIZZLE & RAIN */}
      {(kind === 'drizzle' || kind === 'rain') && (
        <g>
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M17 39H46C50.8 39 54.5 35.3 54.5 30.6C54.5 26.3 51.1 22.8 46.8 22.4C45.3 16.9 40.3 13 34.3 13C27.2 13 21.5 18.5 21.2 25.4C17.2 26 14.2 29.4 14.2 33.4C14.2 36.5 15.5 39 17 39Z"
              fill={`url(#${cloudDarkGrad})`}
            />
          </g>
          <g className={animated ? 'svg-drop-fall' : ''}>
            <line x1="23" y1="44" x2="20.5" y2="52" stroke={`url(#${dropGrad})`} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="33" y1="45" x2="30.5" y2="54" stroke={`url(#${dropGrad})`} strokeWidth="2.8" strokeLinecap="round" />
            {kind === 'rain' && (
              <line x1="43" y1="44" x2="40.5" y2="52" stroke={`url(#${dropGrad})`} strokeWidth="2.8" strokeLinecap="round" />
            )}
          </g>
        </g>
      )}

      {/* THUNDERSTORM */}
      {kind === 'thunderstorm' && (
        <g>
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M16 38H47C51.6 38 55 34.4 55 29.8C55 25.6 51.7 22.1 47.4 21.7C45.9 16.4 41 12.6 35 12.6C28 12.6 22.3 18 22 24.8C18.1 25.4 15.2 28.7 15.2 32.6C15.2 35.6 15.6 38 16 38Z"
              fill={`url(#${cloudDarkGrad})`}
            />
          </g>
          <path
            d="M34 38L27.5 49H33L30.5 58L40 45.5H34.5L38 38H34Z"
            fill={`url(#${boltGrad})`}
            className={animated ? 'svg-bolt-pulse' : ''}
          />
          <line x1="21" y1="44" x2="19" y2="50" stroke={`url(#${dropGrad})`} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="45" y1="44" x2="43" y2="50" stroke={`url(#${dropGrad})`} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* SNOW */}
      {kind === 'snow' && (
        <g>
          <g className={animated ? 'svg-cloud-float' : ''}>
            <path
              d="M17 39H46C50.8 39 54.5 35.3 54.5 30.6C54.5 26.3 51.1 22.8 46.8 22.4C45.3 16.9 40.3 13 34.3 13C27.2 13 21.5 18.5 21.2 25.4C17.2 26 14.2 29.4 14.2 33.4C14.2 36.5 15.5 39 17 39Z"
              fill={`url(#${cloudGrad})`}
            />
          </g>
          <g className={animated ? 'svg-drop-fall' : ''}>
            <circle cx="22" cy="47" r="2.6" fill="#E0F2FE" />
            <circle cx="32" cy="51" r="2.8" fill="#FFFFFF" />
            <circle cx="42" cy="47" r="2.6" fill="#E0F2FE" />
          </g>
        </g>
      )}
    </svg>
  );
}
