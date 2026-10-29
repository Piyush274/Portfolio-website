import { AnalyticsEvent, VisitorSession } from '../types/analytics';

export const FIREBASE_DB_URL = 'https://piyush-portfolio-35f2e-default-rtdb.asia-southeast1.firebasedatabase.app';
const EVENTS_STORAGE_KEY = 'portfolio_analytics_events';
const MAX_LOCAL_EVENTS = 1500;

// Broadcast channel for real-time live updates across tabs
let broadcastChannel: BroadcastChannel | null = null;
try {
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    broadcastChannel = new BroadcastChannel('portfolio_analytics_channel');
  }
} catch (e) {
  // BroadcastChannel not supported or disabled
}

export function subscribeToLiveEvents(callback: (event: AnalyticsEvent) => void): () => void {
  if (!broadcastChannel) {
    // Fallback using storage event
    const handler = (e: StorageEvent) => {
      if (e.key === EVENTS_STORAGE_KEY && e.newValue) {
        try {
          const events: AnalyticsEvent[] = JSON.parse(e.newValue);
          if (events.length > 0) {
            callback(events[events.length - 1]);
          }
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }

  const messageHandler = (ev: MessageEvent) => {
    if (ev.data && ev.data.type === 'NEW_ANALYTICS_EVENT') {
      callback(ev.data.payload);
    }
  };

  broadcastChannel.addEventListener('message', messageHandler);
  return () => {
    broadcastChannel?.removeEventListener('message', messageHandler);
  };
}

const IGNORED_IPS_KEY = 'portfolio_ignored_ips';
// Default includes Piyush's Jio IPv6 prefix covering both PC and Mobile
export const DEFAULT_IGNORED_IPS = ['2409:40d7:100d:19eb'];

export function getIgnoredIps(): string[] {
  try {
    const data = localStorage.getItem(IGNORED_IPS_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return Array.from(new Set([...DEFAULT_IGNORED_IPS, ...parsed]));
      }
    }
  } catch (e) {}
  return [...DEFAULT_IGNORED_IPS];
}

export function addIgnoredIp(ip: string): void {
  if (!ip) return;
  const list = getIgnoredIps();
  if (!list.includes(ip)) {
    list.push(ip);
    try {
      localStorage.setItem(IGNORED_IPS_KEY, JSON.stringify(list));
    } catch (e) {}
  }
}

export function removeIgnoredIp(ip: string): void {
  const list = getIgnoredIps().filter((item) => item !== ip);
  try {
    localStorage.setItem(IGNORED_IPS_KEY, JSON.stringify(list));
  } catch (e) {}
}

export function isIpIgnored(ip?: string): boolean {
  if (!ip) return false;
  const list = getIgnoredIps();
  const lower = ip.toLowerCase();
  return list.some((ignored) => lower.startsWith(ignored.toLowerCase()));
}

export async function purgeEventsForIp(ip: string): Promise<void> {
  // Purge from local storage
  try {
    const events = getAllEvents().filter((ev) => !ev.ip.startsWith(ip));
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
  } catch (e) {}

  // Purge from Firebase
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/events.json`);
    if (res.ok) {
      const data = await res.json();
      if (data) {
        for (const [key, ev] of Object.entries(data as Record<string, any>)) {
          if (ev.ip?.startsWith(ip)) {
            fetch(`${FIREBASE_DB_URL}/events/${key}.json`, { method: 'DELETE' }).catch(() => {});
          }
        }
      }
    }
  } catch (e) {}
}

export function getAllEvents(): AnalyticsEvent[] {
  try {
    const data = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!data) return [];
    const parsed: AnalyticsEvent[] = JSON.parse(data) || [];
    // Automatically purge demo events and ignored owner IP events
    const clean = parsed.filter(
      (ev) =>
        !ev.id?.startsWith('demo_') &&
        !ev.visitorId?.startsWith('demo_') &&
        !isIpIgnored(ev.ip)
    );
    if (clean.length !== parsed.length) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(clean));
    }
    return clean;
  } catch (e) {
    return [];
  }
}

export async function saveEvent(event: AnalyticsEvent): Promise<void> {
  // 1. Save to LocalStorage
  try {
    const existing = getAllEvents();
    existing.push(event);

    // Keep size under limit
    if (existing.length > MAX_LOCAL_EVENTS) {
      existing.splice(0, existing.length - MAX_LOCAL_EVENTS);
    }
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(existing));
  } catch (e) {
    console.error('Failed to save analytics event locally:', e);
  }

  // 2. Broadcast across open tabs
  try {
    broadcastChannel?.postMessage({
      type: 'NEW_ANALYTICS_EVENT',
      payload: event
    });
  } catch (e) {}

  // 3. Sync to Firebase Cloud Realtime Database
  try {
    fetch(`${FIREBASE_DB_URL}/events.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    }).catch((err) => console.debug('Firebase push error:', err));
  } catch (e) {}
}

export async function fetchAllCloudEvents(): Promise<AnalyticsEvent[] | null> {
  try {
    const res = await fetch(`${FIREBASE_DB_URL}/events.json`);
    if (res.ok) {
      const data = await res.json();
      if (data) {
        const events: AnalyticsEvent[] = Object.values(data);
        // Ensure no demo events or ignored owner IP events
        return events.filter(
          (ev) =>
            !ev.id?.startsWith('demo_') &&
            !ev.visitorId?.startsWith('demo_') &&
            !isIpIgnored(ev.ip)
        );
      }
    }
  } catch (err) {
    console.warn('Failed to fetch from Firebase:', err);
  }
  return null;
}

export function isBotSession(session: Partial<VisitorSession>): boolean {
  if (session.isBot) return true;
  const isp = (session.location?.isp || '').toLowerCase();
  const screen = session.device?.screen || '';
  const os = session.device?.os || '';
  const browser = (session.device?.browser || '').toLowerCase();
  if (isp.includes('amazon.com') || isp.includes('microsoft corporation')) return true;
  if (screen === '800x600' && os === 'Linux') return true;
  if (/bot|crawl|spider|headless|lighthouse|preview|vercel/i.test(browser)) return true;
  return false;
}

export function groupEventsIntoSessions(events: AnalyticsEvent[]): VisitorSession[] {
  const sessionsMap = new Map<string, VisitorSession>();

  // Process events in chronological order
  const sorted = [...events].sort((a, b) => a.timestamp - b.timestamp);

  for (const ev of sorted) {
    const key = ev.sessionId || ev.visitorId || 'anon';
    const isBot = ev.isBot || isBotSession({ location: ev.location, device: ev.device });

    if (!sessionsMap.has(key)) {
      sessionsMap.set(key, {
        sessionId: ev.sessionId,
        visitorId: ev.visitorId,
        firstSeen: ev.timestamp,
        lastActive: ev.timestamp,
        durationSeconds: 0,
        ip: ev.ip,
        location: ev.location,
        device: ev.device,
        referrer: ev.referrer || 'Direct',
        pagesVisited: [ev.page],
        totalActions: 1,
        isBot,
        events: [ev]
      });
    } else {
      const session = sessionsMap.get(key)!;
      session.lastActive = ev.timestamp;
      session.durationSeconds = Math.max(0, Math.round((ev.timestamp - session.firstSeen) / 1000));
      session.totalActions += 1;
      session.events.push(ev);
      if (isBot) session.isBot = true;

      if (!session.pagesVisited.includes(ev.page)) {
        session.pagesVisited.push(ev.page);
      }
      // Update location/device if previous was placeholder
      if (session.ip === 'Detecting...' && ev.ip !== 'Detecting...') {
        session.ip = ev.ip;
        session.location = ev.location;
      }
    }
  }

  // Return sessions sorted by newest activity first
  return Array.from(sessionsMap.values()).sort((a, b) => b.lastActive - a.lastActive);
}

export function clearAllAnalytics(): void {
  try {
    localStorage.removeItem(EVENTS_STORAGE_KEY);
  } catch (e) {}

  try {
    fetch(`${FIREBASE_DB_URL}/events.json`, { method: 'DELETE' }).catch(() => {});
  } catch (e) {}
}

export function exportAnalyticsJSON(customEvents?: AnalyticsEvent[]): void {
  const events = customEvents && customEvents.length > 0 ? customEvents : getAllEvents();
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(events, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute('href', dataStr);
  dlAnchor.setAttribute('download', `portfolio-analytics-${new Date().toISOString().slice(0, 10)}.json`);
  dlAnchor.click();
}

export function exportAnalyticsCSV(customEvents?: AnalyticsEvent[]): void {
  const events = customEvents && customEvents.length > 0 ? customEvents : getAllEvents();
  if (events.length === 0) return;

  const headers = ['Timestamp', 'Date', 'IP', 'City', 'Country', 'Device', 'Browser', 'OS', 'Page', 'Action Type', 'Target', 'Referrer'];
  const rows = events.map((ev) => [
    ev.timestamp,
    new Date(ev.timestamp).toLocaleString(),
    `"${ev.ip}"`,
    `"${ev.location?.city || ''}"`,
    `"${ev.location?.country || ''}"`,
    `"${ev.device?.type || ''}"`,
    `"${ev.device?.browser || ''}"`,
    `"${ev.device?.os || ''}"`,
    `"${ev.page}"`,
    `"${ev.type}"`,
    `"${(ev.target || '').replace(/"/g, '""')}"`,
    `"${ev.referrer || 'Direct'}"`
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute('href', encodedUri);
  dlAnchor.setAttribute('download', `portfolio-analytics-${new Date().toISOString().slice(0, 10)}.csv`);
  dlAnchor.click();
}
