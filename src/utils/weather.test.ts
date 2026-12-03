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
  matchLocalDirectoryCities,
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

test('wind speed and visibility convert between metric and imperial in EN and TH', () => {
  assert.deepEqual(formatWindSpeed(16.0934, 'F', 'en'), { value: 10, unitLabel: 'mph' });
  assert.deepEqual(formatWindSpeed(18.4, 'C', 'en'), { value: 18, unitLabel: 'km/h' });
  assert.deepEqual(formatWindSpeed(18.4, 'C', 'th'), { value: 18, unitLabel: 'กม./ชม.' });

  const visMetric = formatVisibility(16000, 'C', 'en');
  assert.equal(visMetric.value, '16');
  assert.equal(visMetric.unitLabel, 'km');
  assert.equal(visMetric.description, 'Crystal clear view');

  const visThai = formatVisibility(16000, 'C', 'th');
  assert.equal(visThai.unitLabel, 'กม.');
  assert.equal(visThai.description, 'ทัศนวิสัยดีเยี่ยม');

  const visImperial = formatVisibility(16093, 'F', 'en');
  assert.equal(visImperial.value, '10');
  assert.equal(visImperial.unitLabel, 'mi');
});

test('WMO weather codes map to accurate EN/TH labels and ambient themes', () => {
  assert.equal(getWeatherMeta(0, 'en').kind, 'clear');
  assert.equal(getWeatherMeta(0, 'th').label, 'ท้องฟ้าแจ่มใส');
  assert.equal(getWeatherMeta(61, 'en').kind, 'rain');
  assert.equal(getWeatherMeta(61, 'th').label, 'มีฝนตก');
  assert.equal(getWeatherMeta(95, 'th').label, 'พายุฝนฟ้าคะนอง');
  assert.equal(getWeatherMeta(73, 'en').kind, 'snow');

  assert.equal(resolveAmbientTheme(0, true, 13), 'sunny-day');
  assert.equal(resolveAmbientTheme(0, true, 18), 'golden-hour');
  assert.equal(resolveAmbientTheme(0, false, 22), 'clear-night');
  assert.equal(resolveAmbientTheme(63, true, 14), 'rainy');
  assert.equal(resolveAmbientTheme(95, false, 23), 'storm');
});

test('compass directions normalize angles across 0-360 boundaries in EN and TH', () => {
  assert.equal(getCompassDirection(0, 'en'), 'N');
  assert.equal(getCompassDirection(0, 'th'), 'เหนือ');
  assert.equal(getCompassDirection(358, 'en'), 'N');
  assert.equal(getCompassDirection(90, 'en'), 'E');
  assert.equal(getCompassDirection(225, 'en'), 'SW');
  assert.equal(getCompassDirection(-90, 'en'), 'W');
});

test('dew point, UV, and AQI categories produce expected bounds in EN and TH', () => {
  const dp = calculateDewPointC(30, 70);
  assert.ok(dp > 23 && dp < 25, `expected dew point around 24°C, got ${dp}`);

  assert.equal(getUvCategory(1.5, 'en').label, 'Low');
  assert.equal(getUvCategory(1.5, 'th').label, 'ต่ำ');
  assert.equal(getUvCategory(6.5, 'en').label, 'High');
  assert.equal(getUvCategory(12, 'en').percent, 100);

  assert.equal(getAqiCategory(35, 'en').label, 'Good');
  assert.equal(getAqiCategory(35, 'th').label, 'ดี');
  assert.equal(getAqiCategory(85, 'en').label, 'Moderate');
  assert.equal(getAqiCategory(165, 'th').label, 'มีผลต่อสุขภาพ');
});

test('7-day temperature range bar geometry handles normal and flat ranges', () => {
  const bar = computeRangeBarGeometry(24, 32, 20, 40);
  assert.equal(bar.leftPct, 20);
  assert.equal(bar.widthPct, 40);

  const flat = computeRangeBarGeometry(25, 25, 25, 25);
  assert.deepEqual(flat, { leftPct: 0, widthPct: 100 });
});

test('hour labels format Now and clock cleanly in EN and TH', () => {
  assert.equal(formatHourLabel('2026-12-02T14:00', 0, 'en'), 'Now');
  assert.equal(formatHourLabel('2026-12-02T14:00', 0, 'th'), 'ตอนนี้');
  assert.equal(formatHourLabel('2026-12-02T15:00', 3, 'en'), '3 PM');
  assert.equal(formatHourLabel('2026-12-02T15:00', 3, 'th'), '15:00');
});

test('Thai city search directory matches Thai spellings and aliases', () => {
  assert.ok(matchLocalDirectoryCities('เชียงใหม่').some((c) => c.id === 'chiang-mai-th'));
  assert.ok(matchLocalDirectoryCities('กรุงเทพ').some((c) => c.id === 'bangkok-th'));
  assert.ok(matchLocalDirectoryCities('กทม').some((c) => c.id === 'bangkok-th'));
  assert.ok(matchLocalDirectoryCities('โคราช').some((c) => c.id === 'nakhon-ratchasima-th'));
  assert.ok(matchLocalDirectoryCities('โตเกียว').some((c) => c.id === 'tokyo-jp'));
});

test('user preferences including language round-trip cleanly through storage', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };

  const initial = loadUserPreferences(mockStorage);
  assert.equal(initial.unit, 'C');
  assert.equal(initial.language, 'th');
  assert.equal(initial.lastLocation.name, DEFAULT_BANGKOK_LOCATION.name);

  saveUserPreferences(
    {
      unit: 'F',
      language: 'en',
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
  assert.equal(reloaded.language, 'en');
  assert.equal(reloaded.lastLocation.name, 'Tokyo');
  assert.equal(reloaded.lastLocation.nameTh, 'โตเกียว');
  assert.equal(reloaded.savedLocations.length, 1);
});
