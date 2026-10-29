export interface GeoLocation {
  ip: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  flag: string;
  latitude?: number;
  longitude?: number;
  isp?: string;
  timezone?: string;
}

export interface DeviceInfo {
  type: 'Desktop' | 'Mobile' | 'Tablet';
  browser: string;
  os: string;
  screen: string;
  language: string;
}

export type EventType =
  | 'pageview'
  | 'click'
  | 'scroll'
  | 'cv_view'
  | 'cv_download'
  | 'contact_submit'
  | 'whatsapp_click'
  | 'social_click'
  | 'project_view'
  | 'custom';

export interface AnalyticsEvent {
  id: string;
  visitorId: string;
  sessionId: string;
  timestamp: number;
  type: EventType;
  page: string;
  target?: string;
  details?: Record<string, any>;
  ip: string;
  location: GeoLocation;
  device: DeviceInfo;
  referrer: string;
  isBot?: boolean;
}

export interface VisitorSession {
  sessionId: string;
  visitorId: string;
  firstSeen: number;
  lastActive: number;
  durationSeconds: number;
  ip: string;
  location: GeoLocation;
  device: DeviceInfo;
  referrer: string;
  pagesVisited: string[];
  totalActions: number;
  isBot?: boolean;
  events: AnalyticsEvent[];
}

export interface CloudConfig {
  provider: 'none' | 'firebase' | 'supabase';
  firebaseUrl?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

