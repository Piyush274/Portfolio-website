import { GeoLocation } from '../types/analytics';

const GEO_CACHE_KEY = 'portfolio_geo_cache';

const DEFAULT_GEO: GeoLocation = {
  ip: 'Detecting...',
  city: 'Unknown City',
  region: 'Unknown Region',
  country: 'Unknown Country',
  countryCode: 'XX',
  flag: '🌐',
  isp: 'Unknown ISP',
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
};

export async function getVisitorLocation(): Promise<GeoLocation> {
  // Check sessionStorage cache first
  try {
    const cached = sessionStorage.getItem(GEO_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.ip && parsed.ip !== 'Detecting...') {
        return parsed;
      }
    }
  } catch (e) {
    // ignore sessionStorage errors
  }

  // Primary API: ipwho.is (fast, free, CORS friendly, includes flag emoji)
  try {
    const res = await fetch('https://ipwho.is/', {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(4000)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false) {
        const geo: GeoLocation = {
          ip: data.ip || 'Unknown IP',
          city: data.city || 'Unknown City',
          region: data.region || 'Unknown Region',
          country: data.country || 'Unknown Country',
          countryCode: data.country_code || 'XX',
          flag: data.flag?.emoji || getFlagEmoji(data.country_code),
          latitude: data.latitude,
          longitude: data.longitude,
          isp: data.connection?.isp || data.connection?.org || 'Unknown ISP',
          timezone: data.timezone?.id || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
        };

        try {
          sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(geo));
        } catch (err) {
          // ignore
        }
        return geo;
      }
    }
  } catch (err) {
    console.debug('ipwho.is lookup failed, trying fallback...', err);
  }

  // Fallback 1: ipapi.co
  try {
    const res = await fetch('https://ipapi.co/json/', {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(4000)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        const geo: GeoLocation = {
          ip: data.ip,
          city: data.city || 'Unknown City',
          region: data.region || 'Unknown Region',
          country: data.country_name || 'Unknown Country',
          countryCode: data.country_code || 'XX',
          flag: getFlagEmoji(data.country_code),
          latitude: data.latitude,
          longitude: data.longitude,
          isp: data.org || 'Unknown ISP',
          timezone: data.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
        };

        try {
          sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(geo));
        } catch (e) {}
        return geo;
      }
    }
  } catch (err) {
    console.debug('ipapi.co lookup failed', err);
  }

  // Fallback 2: ipify for IP only
  try {
    const res = await fetch('https://api.ipify.org?format=json', {
      signal: AbortSignal.timeout(3000)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        const geo: GeoLocation = {
          ...DEFAULT_GEO,
          ip: data.ip
        };
        try {
          sessionStorage.setItem(GEO_CACHE_KEY, JSON.stringify(geo));
        } catch (e) {}
        return geo;
      }
    }
  } catch (err) {
    // ignore
  }

  return DEFAULT_GEO;
}

// Convert 2-letter ISO country code into Unicode flag emoji
export function getFlagEmoji(countryCode?: string): string {
  if (!countryCode || countryCode.length !== 2) return '🌐';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

