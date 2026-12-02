import type { AmbientThemeKey } from '../types/weather';

interface AmbientBackdropProps {
  theme: AmbientThemeKey;
}

interface PaletteConfig {
  base: string;
  orb1: string;
  orb2: string;
  orb3: string;
  orb4: string;
  effect?: 'rain' | 'snow' | 'stars' | 'storm';
}

const PALETTES: Record<AmbientThemeKey, PaletteConfig> = {
  'sunny-day': {
    base: 'linear-gradient(155deg, #092c54 0%, #104c80 46%, #0c355e 100%)',
    orb1: 'radial-gradient(circle, rgba(251, 191, 36, 0.56) 0%, rgba(245, 158, 11, 0.16) 48%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(34, 211, 238, 0.48) 0%, rgba(14, 165, 233, 0.15) 50%, transparent 74%)',
    orb3: 'radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(2, 132, 199, 0.12) 52%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(253, 224, 71, 0.30) 0%, transparent 65%)',
  },
  'golden-hour': {
    base: 'linear-gradient(155deg, #1b1736 0%, #3d2449 48%, #1d2846 100%)',
    orb1: 'radial-gradient(circle, rgba(251, 146, 60, 0.62) 0%, rgba(234, 88, 12, 0.18) 50%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(244, 114, 182, 0.42) 0%, rgba(190, 24, 93, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(30, 64, 175, 0.1) 52%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(253, 186, 116, 0.35) 0%, transparent 65%)',
  },
  'cloudy-day': {
    base: 'linear-gradient(155deg, #0d1d33 0%, #1c3959 50%, #11233b 100%)',
    orb1: 'radial-gradient(circle, rgba(56, 189, 248, 0.50) 0%, rgba(14, 116, 144, 0.16) 50%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(129, 140, 248, 0.40) 0%, rgba(79, 70, 229, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(45, 212, 191, 0.34) 0%, transparent 70%)',
    orb4: 'radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, transparent 68%)',
  },
  rainy: {
    base: 'linear-gradient(160deg, #091322 0%, #14263d 52%, #0c1729 100%)',
    orb1: 'radial-gradient(circle, rgba(59, 130, 246, 0.42) 0%, rgba(30, 58, 138, 0.16) 52%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(45, 212, 191, 0.30) 0%, rgba(15, 118, 110, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(99, 102, 241, 0.36) 0%, rgba(49, 46, 129, 0.12) 52%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(148, 163, 184, 0.22) 0%, transparent 65%)',
    effect: 'rain',
  },
  storm: {
    base: 'linear-gradient(160deg, #070b18 0%, #151b33 52%, #090e1d 100%)',
    orb1: 'radial-gradient(circle, rgba(99, 102, 241, 0.46) 0%, rgba(49, 46, 129, 0.18) 52%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(56, 189, 248, 0.32) 0%, rgba(14, 116, 144, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(168, 85, 247, 0.32) 0%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(250, 204, 21, 0.16) 0%, transparent 65%)',
    effect: 'storm',
  },
  snow: {
    base: 'linear-gradient(160deg, #102136 0%, #1f3c5c 50%, #12263e 100%)',
    orb1: 'radial-gradient(circle, rgba(224, 242, 254, 0.44) 0%, rgba(125, 211, 252, 0.15) 50%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(165, 243, 252, 0.36) 0%, rgba(56, 189, 248, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(199, 210, 254, 0.34) 0%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(255, 255, 255, 0.22) 0%, transparent 68%)',
    effect: 'snow',
  },
  'clear-night': {
    base: 'linear-gradient(160deg, #050817 0%, #111333 48%, #070d22 100%)',
    orb1: 'radial-gradient(circle, rgba(99, 102, 241, 0.48) 0%, rgba(67, 56, 202, 0.15) 52%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(56, 189, 248, 0.36) 0%, rgba(2, 132, 199, 0.12) 52%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(139, 92, 246, 0.40) 0%, rgba(88, 28, 135, 0.14) 52%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(34, 211, 238, 0.24) 0%, transparent 65%)',
    effect: 'stars',
  },
  'cloudy-night': {
    base: 'linear-gradient(160deg, #070c1b 0%, #172038 52%, #0a1021 100%)',
    orb1: 'radial-gradient(circle, rgba(99, 102, 241, 0.34) 0%, rgba(30, 41, 59, 0.14) 52%, transparent 72%)',
    orb2: 'radial-gradient(circle, rgba(71, 85, 105, 0.42) 0%, transparent 72%)',
    orb3: 'radial-gradient(circle, rgba(56, 189, 248, 0.26) 0%, transparent 72%)',
    orb4: 'radial-gradient(circle, rgba(129, 140, 248, 0.22) 0%, transparent 65%)',
  },
};

const RAIN_STREAKS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7 + (i % 5) * 1.4) % 100}%`,
  delay: `${((i * 0.27) % 2.4).toFixed(2)}s`,
  duration: `${(1.15 + (i % 5) * 0.18).toFixed(2)}s`,
  height: `${68 + (i % 4) * 26}px`,
}));

const SNOW_FLAKES = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: `${(i * 4.1 + (i % 3) * 2.1) % 100}%`,
  delay: `${((i * 0.45) % 6).toFixed(2)}s`,
  duration: `${(6.5 + (i % 5) * 1.6).toFixed(2)}s`,
  size: `${3 + (i % 4)}px`,
}));

const STARS = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 19.3 + 7) % 98}%`,
  top: `${(i * 13.7 + 4) % 58}%`,
  size: `${1.5 + (i % 3) * 0.8}px`,
  duration: `${(2.8 + (i % 5) * 0.9).toFixed(2)}s`,
  delay: `${((i * 0.37) % 3.2).toFixed(2)}s`,
}));

export function AmbientBackdrop({ theme }: AmbientBackdropProps) {
  const palette = PALETTES[theme];

  return (
    <div
      data-testid="ambient-backdrop"
      data-theme={theme}
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden transition-all duration-1000"
      style={{ background: palette.base }}
    >
      {/* Glowing slow-moving liquid orbs */}
      <div
        className="animate-orb-1 absolute -top-[18vh] -left-[10vw] h-[68vh] w-[68vw] rounded-full blur-3xl transition-all duration-1000"
        style={{ background: palette.orb1 }}
      />
      <div
        className="animate-orb-2 absolute top-[18vh] -right-[14vw] h-[72vh] w-[62vw] rounded-full blur-3xl transition-all duration-1000"
        style={{ background: palette.orb2 }}
      />
      <div
        className="animate-orb-3 absolute -bottom-[22vh] left-[18vw] h-[66vh] w-[64vw] rounded-full blur-3xl transition-all duration-1000"
        style={{ background: palette.orb3 }}
      />
      <div
        className="animate-orb-2 absolute top-[45vh] left-[36vw] h-[44vh] w-[44vw] rounded-full blur-3xl opacity-80 transition-all duration-1000"
        style={{ background: palette.orb4 }}
      />

      {/* Subtle atmospheric weather layers */}
      {(palette.effect === 'rain' || palette.effect === 'storm') && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
          {RAIN_STREAKS.map((streak) => (
            <span
              key={streak.id}
              className="animate-rain-streak absolute top-0 w-px bg-gradient-to-b from-transparent via-sky-200/60 to-transparent"
              style={{
                left: streak.left,
                height: streak.height,
                animationDelay: streak.delay,
                animationDuration: streak.duration,
              }}
            />
          ))}
        </div>
      )}

      {palette.effect === 'snow' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-80">
          {SNOW_FLAKES.map((flake) => (
            <span
              key={flake.id}
              className="animate-snow-flake absolute top-0 rounded-full bg-white/80 blur-[0.5px]"
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            />
          ))}
        </div>
      )}

      {palette.effect === 'stars' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {STARS.map((star) => (
            <span
              key={star.id}
              className="animate-star-twinkle absolute rounded-full bg-white"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDuration: star.duration,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Measured contrast depth scrim ensuring crisp legibility on every sky */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.06) 0%, rgba(6,11,25,0.22) 60%, rgba(4,8,19,0.52) 100%)',
        }}
      />
    </div>
  );
}
