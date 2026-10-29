import { AnalyticsEvent, DeviceInfo, EventType } from '../types/analytics';
import { getVisitorLocation } from './geoService';
import { saveEvent, isIpIgnored } from './analyticsStorage';

const VISITOR_ID_KEY = 'portfolio_visitor_id';
const SESSION_ID_KEY = 'portfolio_session_id';
const IGNORE_DEVICE_KEY = 'portfolio_ignore_device';

export function isDeviceExcluded(): boolean {
  try {
    return localStorage.getItem(IGNORE_DEVICE_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

export function setDeviceExcluded(excluded: boolean): void {
  try {
    if (excluded) {
      localStorage.setItem(IGNORE_DEVICE_KEY, 'true');
    } else {
      localStorage.removeItem(IGNORE_DEVICE_KEY);
    }
  } catch (e) {}
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 8)}`;
}

export function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_ID_KEY);
    if (!id) {
      id = generateId('v');
      localStorage.setItem(VISITOR_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return generateId('v');
  }
}

export function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_ID_KEY);
    if (!id) {
      id = generateId('s');
      sessionStorage.setItem(SESSION_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return generateId('s');
  }
}

export function getDeviceInfo(): DeviceInfo {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  let os = 'Unknown OS';
  if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Macintosh|Mac OS X/i.test(ua)) os = 'macOS';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Unknown Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/MSIE|Trident/i.test(ua)) browser = 'IE';

  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
  let type: 'Desktop' | 'Mobile' | 'Tablet' = 'Desktop';
  if (/Mobi|Android|iPhone/i.test(ua) || width < 640) {
    type = 'Mobile';
  } else if (/iPad|Tablet/i.test(ua) || (width >= 640 && width <= 1024)) {
    type = 'Tablet';
  }

  return {
    type,
    browser,
    os,
    screen: typeof window !== 'undefined' ? `${window.screen.width}x${window.screen.height}` : '1920x1080',
    language: typeof navigator !== 'undefined' ? navigator.language : 'en'
  };
}

export function isAutomatedBot(): boolean {
  if (typeof navigator === 'undefined') return false;
  if ((navigator as any).webdriver) return true;
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/bot|crawler|spider|headless|lighthouse|pingdom|vercel|preview|mediapartners|slurp|wget|curl/i.test(ua)) {
    return true;
  }
  if (typeof window !== 'undefined' && window.screen.width === 800 && window.screen.height === 600) {
    return true;
  }
  return false;
}

let isTrackingDisabled = false;
export function setAdminTrackingDisabled(disabled: boolean) {
  isTrackingDisabled = disabled;
}

export async function trackEvent(
  type: EventType,
  target?: string,
  details?: Record<string, any>
): Promise<void> {
  // If tracking is disabled or this device is excluded as an admin device, skip
  if (isTrackingDisabled || isDeviceExcluded()) return;

  // Don't track events happening on the /admin page to avoid clutter
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
    return;
  }

  try {
    const location = await getVisitorLocation();

    // Skip if visitor IP matches owner's excluded PC / Mobile IP
    if (isIpIgnored(location.ip)) {
      return;
    }
    const isBot =
      isAutomatedBot() ||
      Boolean(location.isp?.includes('Amazon.com') || location.isp?.includes('Microsoft Corporation'));

    const event: AnalyticsEvent = {
      id: generateId('ev'),
      visitorId: getVisitorId(),
      sessionId: getSessionId(),
      timestamp: Date.now(),
      type,
      page: typeof window !== 'undefined' ? window.location.pathname : '/',
      target: target || type,
      details,
      ip: location.ip,
      location,
      device: getDeviceInfo(),
      referrer: typeof document !== 'undefined' ? document.referrer || 'Direct' : 'Direct',
      isBot
    };

    await saveEvent(event);
  } catch (err) {
    console.debug('Failed to track event:', err);
  }
}

// Track page views
export function trackPageView(pagePath: string) {
  if (pagePath.startsWith('/admin')) return;
  trackEvent('pageview', `Viewed ${pagePath === '/' ? 'Homepage' : pagePath}`);
}

// Explicit helper for CV actions
export function trackCvAction(action: 'view_modal' | 'view_page' | 'download_pdf') {
  const map: Record<string, { type: EventType; label: string }> = {
    view_modal: { type: 'cv_view', label: 'Opened CV Preview Modal' },
    view_page: { type: 'cv_view', label: 'Visited Full CV Page' },
    download_pdf: { type: 'cv_download', label: 'Downloaded CV (PDF)' }
  };
  const item = map[action];
  if (item) {
    trackEvent(item.type, item.label, { action });
  }
}

// Explicit helper for Contact Form
export function trackContactSubmit(name: string, email: string) {
  trackEvent('contact_submit', `Sent Contact Message (${name})`, {
    name,
    emailDomain: email.split('@')[1] || ''
  });
}

// Explicit helper for WhatsApp
export function trackWhatsAppClick(source: string = 'Floating Button') {
  trackEvent('whatsapp_click', `Clicked WhatsApp Chat (${source})`, { source });
}

