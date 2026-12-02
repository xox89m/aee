import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BANGKOK_LOCATION,
  calculateDewPointC,
  computeRangeBarGeometry,
  convertTemp,
  formatHourLabel,
  formatTemp,
  formatVisibility,
  formatWindSpeed,
  getAqiCategory,
  getCompassDirection,
  getUvCategory,
  getWeatherMeta,
  loadUserPreferences,
  resolveAmbientTheme,
  saveUserPreferences,
} from './weather';

test('temperature conversion and formatting work accurately for C and F', () => {
  assert.equal(convertTemp(0, 'F'), 32);
  assert.equal(convertTemp(100, 'F'), 212);
  assert.equal(convertTemp(32.4, 'C'), 32.4);
  assert.equal(formatTemp(32.6, 'C'), '33°');
  assert.equal(formatTemp(25, 'F'), '77°');
});

test('wind speed and visibility convert between metric and imperial', () => {
  assert.deepEqual(formatWindSpeed(16.0934, 'F'), { value: 10, unitLabel: 'mph' });
  assert.deepEqual(formatWindSpeed(18.4, 'C'), { value: 18, unitLabel: 'km/h' });

  const visMetric = formatVisibility(16000, 'C');
  assert.equal(visMetric.value, '16');
  assert.equal(visMetric.unitLabel, 'km');
  assert.equal(visMetric.description, 'Crystal clear view');

  const visImperial = formatVisibility(16093, 'F');
  assert.equal(visImperial.value, '10');
  assert.equal(visImperial.unitLabel, 'mi');
});

test('WMO weather codes map to accurate labels and ambient themes', () => {
  assert.equal(getWeatherMeta(0).kind, 'clear');
  assert.equal(getWeatherMeta(61).kind, 'rain');
  assert.equal(getWeatherMeta(95).kind, 'thunderstorm');
  assert.equal(getWeatherMeta(73).kind, 'snow');

  assert.equal(resolveAmbientTheme(0, true, 13), 'sunny-day');
  assert.equal(resolveAmbientTheme(0, true, 18), 'golden-hour');
  assert.equal(resolveAmbientTheme(0, false, 22), 'clear-night');
  assert.equal(resolveAmbientTheme(63, true, 14), 'rainy');
  assert.equal(resolveAmbientTheme(95, false, 23), 'storm');
});

test('compass directions normalize angles across 0-360 boundaries', () => {
  assert.equal(getCompassDirection(0), 'N');
  assert.equal(getCompassDirection(358), 'N');
  assert.equal(getCompassDirection(90), 'E');
  assert.equal(getCompassDirection(225), 'SW');
  assert.equal(getCompassDirection(-90), 'W');
});

test('dew point, UV, and AQI categories produce expected bounds', () => {
  const dp = calculateDewPointC(30, 70);
  assert.ok(dp > 23 && dp < 25, `expected dew point around 24°C, got ${dp}`);

  assert.equal(getUvCategory(1.5).label, 'Low');
  assert.equal(getUvCategory(6.5).label, 'High');
  assert.equal(getUvCategory(12).percent, 100);

  assert.equal(getAqiCategory(35).label, 'Good');
  assert.equal(getAqiCategory(85).label, 'Moderate');
  assert.equal(getAqiCategory(165).label, 'Unhealthy');
});

test('7-day temperature range bar geometry handles normal and flat ranges', () => {
  const bar = computeRangeBarGeometry(24, 32, 20, 40);
  assert.equal(bar.leftPct, 20);
  assert.equal(bar.widthPct, 40);

  const flat = computeRangeBarGeometry(25, 25, 25, 25);
  assert.deepEqual(flat, { leftPct: 0, widthPct: 100 });
});

test('hour labels format Now and 12-hour clock cleanly', () => {
  assert.equal(formatHourLabel('2026-12-02T14:00', 0), 'Now');
  assert.equal(formatHourLabel('2026-12-02T00:00', 1), '12 AM');
  assert.equal(formatHourLabel('2026-12-02T12:00', 2), '12 PM');
  assert.equal(formatHourLabel('2026-12-02T15:00', 3), '3 PM');
});

test('user preferences round-trip cleanly through storage', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };

  const initial = loadUserPreferences(mockStorage);
  assert.equal(initial.unit, 'C');
  assert.equal(initial.lastLocation.name, DEFAULT_BANGKOK_LOCATION.name);

  saveUserPreferences(
    {
      unit: 'F',
      lastLocation: {
        id: 'tokyo-jp',
        name: 'Tokyo',
        country: 'Japan',
        latitude: 35.6762,
        longitude: 139.6503,
      },
      savedLocations: [DEFAULT_BANGKOK_LOCATION],
    },
    mockStorage,
  );

  const reloaded = loadUserPreferences(mockStorage);
  assert.equal(reloaded.unit, 'F');
  assert.equal(reloaded.lastLocation.name, 'Tokyo');
  assert.equal(reloaded.savedLocations.length, 1);
});
