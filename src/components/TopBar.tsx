import React, { useEffect, useRef, useState } from 'react';
import { Loader2, LocateFixed, MapPin, Search, X } from 'lucide-react';
import type { CityLocation, TemperatureUnit } from '../types/weather';
import { searchCities } from '../services/openMeteo';
import { PRESET_CITIES } from '../utils/weather';

interface TopBarProps {
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
  onSelectCity: (city: CityLocation) => void;
  onLocateMe: () => void;
  isLocating: boolean;
  currentCityId: string;
}

export function TopBar({
  unit,
  onUnitChange,
  onSelectCity,
  onLocateMe,
  isLocating,
  currentCityId,
}: TopBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [searchError, setSearchError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Close dropdown on outside pointer down
  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, []);

  // Live debounced geocoding search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setIsSearching(false);
      setSearchError(null);
      setHighlightedIndex(-1);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError(null);

    const timer = window.setTimeout(async () => {
      try {
        const matches = await searchCities(trimmed, controller.signal);
        setResults(matches);
        setHighlightedIndex(matches.length > 0 ? 0 : -1);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          // Graceful local fallback filter for preset cities when offline
          const localMatches = PRESET_CITIES.filter(
            (c) =>
              c.name.toLowerCase().includes(trimmed.toLowerCase()) ||
              c.country.toLowerCase().includes(trimmed.toLowerCase()),
          );
          setResults(localMatches);
          setSearchError(localMatches.length === 0 ? 'Unable to reach city search right now.' : null);
        }
      } finally {
        setIsSearching(false);
      }
    }, 240);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const displayedList = query.trim().length < 2 ? PRESET_CITIES : results;

  const commitSelection = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setIsOpen(true);
      return;
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        displayedList.length === 0 ? -1 : (prev + 1) % displayedList.length,
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        displayedList.length === 0 ? -1 : (prev - 1 + displayedList.length) % displayedList.length,
      );
    } else if (e.key === 'Enter' && highlightedIndex >= 0 && displayedList[highlightedIndex]) {
      e.preventDefault();
      commitSelection(displayedList[highlightedIndex]);
    }
  };

  return (
    <header className="relative z-40 mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 pt-5 pb-2 sm:flex-nowrap sm:gap-6 sm:px-6 lg:px-8">
      {/* Zone 1: Clean single-line brand wordmark */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-semibold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
      >
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/30 bg-white/15 shadow-inner backdrop-blur-md"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="5" fill="#FDE68A" />
            <path
              d="M6.5 18.5H17.5C19.43 18.5 21 16.93 21 15C21 13.18 19.6 11.68 17.82 11.52C17.2 9.48 15.3 8 13.05 8C10.35 8 8.15 10.14 8.05 12.82C6.34 13.1 5 14.58 5 16.38C5 17.55 5.67 18.5 6.5 18.5Z"
              fill="white"
              fillOpacity="0.92"
            />
          </svg>
        </span>
        <span>Aether</span>
      </a>

      {/* Zone 2: Glassmorphic live autocomplete search bar */}
      <div ref={containerRef} className="relative order-3 w-full sm:order-2 sm:max-w-md lg:max-w-lg">
        <label htmlFor="city-search-input" className="sr-only">
          Search for a city
        </label>
        <div className="liquid-glass-control flex h-11 items-center rounded-full px-3.5 transition-all focus-within:border-white/45 focus-within:bg-slate-950/50">
          <Search className="mr-2.5 h-4 w-4 shrink-0 text-white/65" aria-hidden="true" />
          <input
            ref={inputRef}
            id="city-search-input"
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search city or region..."
            autoComplete="off"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls="city-search-listbox"
            aria-autocomplete="list"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
          />

          {isSearching && (
            <Loader2 className="ml-2 h-4 w-4 shrink-0 animate-spin text-white/70" aria-hidden="true" />
          )}

          {query && !isSearching && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setResults([]);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white/70"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <div className="mx-1.5 h-5 w-px bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={onLocateMe}
            disabled={isLocating}
            aria-label="Use my current location"
            title="Use my current location"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-white/70"
          >
            {isLocating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LocateFixed className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Live Autocomplete Glass Dropdown */}
        {isOpen && (
          <div
            id="city-search-listbox"
            role="listbox"
            aria-label="City suggestions"
            className="liquid-glass-dropdown absolute top-13 right-0 left-0 z-50 overflow-hidden rounded-2xl p-1.5"
          >
            <div className="px-3 pt-1.5 pb-1 text-xs font-medium text-white/55">
              {query.trim().length < 2 ? 'Featured destinations' : 'Search results'}
            </div>

            {searchError && (
              <p className="px-3 py-2.5 text-sm text-amber-200/90">{searchError}</p>
            )}

            {isSearching && displayedList.length === 0 && (
              <div className="space-y-1.5 p-2" aria-busy="true" aria-label="Searching cities">
                {[0, 1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-10 w-full animate-pulse rounded-xl bg-white/10"
                  />
                ))}
              </div>
            )}

            {!searchError && !isSearching && displayedList.length === 0 && (
              <p className="px-3 py-3 text-sm text-white/65">
                No matching cities found for &ldquo;{query.trim()}&rdquo;.
              </p>
            )}

            <ul className="max-h-68 overflow-y-auto">
              {displayedList.map((city, idx) => {
                const isHighlighted = idx === highlightedIndex;
                const isCurrent = city.id === currentCityId;
                return (
                  <li key={city.id} role="option" aria-selected={isHighlighted}>
                    <button
                      type="button"
                      onClick={() => commitSelection(city)}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isHighlighted ? 'bg-white/15 text-white' : 'text-white/85 hover:bg-white/10'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <MapPin className="h-4 w-4 shrink-0 text-sky-300/85" aria-hidden="true" />
                        <span className="min-w-0 truncate text-sm font-medium">
                          {city.name}
                          {city.admin1 && city.admin1 !== city.name ? (
                            <span className="font-normal text-white/60">, {city.admin1}</span>
                          ) : null}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs text-white/60">
                        {isCurrent ? 'Current' : city.country}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Zone 3: Smooth °C / °F Glass Toggle Pill */}
      <div
        role="group"
        aria-label="Temperature unit"
        className="liquid-glass-control relative order-2 flex h-11 shrink-0 items-center rounded-full p-1 sm:order-3"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-1 h-9 w-[46px] rounded-full bg-white/24 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_2px_8px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-out"
          style={{
            transform: unit === 'F' ? 'translate3d(46px, 0, 0)' : 'translate3d(0, 0, 0)',
          }}
        />
        <button
          type="button"
          onClick={() => onUnitChange('C')}
          aria-pressed={unit === 'C'}
          aria-label="Switch to Celsius"
          className={`relative z-10 flex h-9 w-[46px] items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-white/80 ${
            unit === 'C' ? 'text-white' : 'text-white/65 hover:text-white/90'
          }`}
        >
          °C
        </button>
        <button
          type="button"
          onClick={() => onUnitChange('F')}
          aria-pressed={unit === 'F'}
          aria-label="Switch to Fahrenheit"
          className={`relative z-10 flex h-9 w-[46px] items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-white/80 ${
            unit === 'F' ? 'text-white' : 'text-white/65 hover:text-white/90'
          }`}
        >
          °F
        </button>
      </div>
    </header>
  );
}
