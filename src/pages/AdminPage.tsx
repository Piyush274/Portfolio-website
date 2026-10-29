import React, { useState, useEffect, useMemo } from 'react';
import {
  Lock,
  Unlock,
  ShieldAlert,
  Eye,
  EyeOff,
  Users,
  Activity,
  MousePointer,
  Globe,
  Smartphone,
  Laptop,
  Tablet,
  Download,
  Trash2,
  RefreshCw,
  LogOut,
  Search,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Calendar,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  FileText,
  ExternalLink,
  Ban,
  ShieldCheck,
  Plus,
  X
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { AnalyticsEvent, VisitorSession } from '../types/analytics';
import {
  getAllEvents,
  groupEventsIntoSessions,
  clearAllAnalytics,
  exportAnalyticsCSV,
  exportAnalyticsJSON,
  subscribeToLiveEvents,
  fetchAllCloudEvents,
  isBotSession,
  getIgnoredIps,
  addIgnoredIp,
  removeIgnoredIp,
  isIpIgnored,
  purgeEventsForIp
} from '../lib/analyticsStorage';
import { setDeviceExcluded, isDeviceExcluded } from '../lib/analyticsTracker';
import toast from 'react-hot-toast';

const HARDCODED_PIN = '1180';
const ADMIN_AUTH_KEY = 'portfolio_admin_authenticated';

export const AdminPage: React.FC = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
    } catch (e) {
      return false;
    }
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  // Analytics Data State
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'today' | 'mobile' | 'desktop' | 'conversions'>('all');
  const [activeTab, setActiveTab] = useState<'overview' | 'visitors' | 'feed'>('overview');
  const [hideBots, setHideBots] = useState<boolean>(true);
  const [showIpModal, setShowIpModal] = useState<boolean>(false);
  const [newIpInput, setNewIpInput] = useState<string>('');
  const [ignoredIpsList, setIgnoredIpsList] = useState<string[]>(() => getIgnoredIps());
  const [deviceExcluded, setDeviceExcludedState] = useState<boolean>(() => isDeviceExcluded());

  // Load events
  const loadData = async () => {
    setLoading(true);
    try {
      const localEvents = getAllEvents();
      const cloudEvents = await fetchAllCloudEvents();

      const eventMap = new Map<string, AnalyticsEvent>();
      localEvents.forEach((ev) => eventMap.set(ev.id, ev));
      if (cloudEvents) {
        cloudEvents.forEach((ev) => eventMap.set(ev.id, ev));
      }
      setEvents(Array.from(eventMap.values()));
    } catch (e) {
      const localEvents = getAllEvents();
      setEvents(localEvents);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();

      // Listen for real-time live events across tabs
      const unsubscribe = subscribeToLiveEvents((newEvent) => {
        setEvents((prev) => [...prev, newEvent]);
        toast.custom(
          (t) => (
            <div
              className={`${
                t.visible ? 'animate-enter' : 'animate-leave'
              } max-w-sm w-full bg-[#1e1e1e] text-white shadow-xl rounded-lg pointer-events-auto flex ring-1 ring-white/10 p-3 border-l-4 border-emerald-500`}
            >
              <div className="flex-1">
                <p className="text-xs font-semibold text-emerald-400">Live Activity</p>
                <p className="text-sm font-medium">{newEvent.target || newEvent.type}</p>
                <p className="text-xs text-neutral-400">
                  {newEvent.location.flag} {newEvent.location.city}, {newEvent.location.country} ({newEvent.ip})
                </p>
              </div>
            </div>
          ),
          { duration: 3000, position: 'bottom-right' }
        );
      });

      return () => {
        unsubscribe();
      };
    }
  }, [isAuthenticated]);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === HARDCODED_PIN) {
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
        // Automatically exclude this device from being tracked
        setDeviceExcluded(true);
        setDeviceExcludedState(true);
      } catch (err) {}
      setIsAuthenticated(true);
      toast.success('Welcome back, Admin! (Device excluded from stats)', {
        icon: '👋',
        style: { background: '#222', color: '#fff' }
      });
    } else {
      setIsShaking(true);
      toast.error('Invalid Password. Access Denied.', {
        style: { background: '#991b1b', color: '#fff' }
      });
      setTimeout(() => setIsShaking(false), 600);
      setPasswordInput('');
    }
  };

  // Exclude an IP address permanently
  const handleExcludeIp = async (ipToExclude: string) => {
    if (!ipToExclude) return;
    if (window.confirm(`Exclude IP "${ipToExclude}" from stats? All past and future visits from this IP will be ignored.`)) {
      addIgnoredIp(ipToExclude);
      setIgnoredIpsList(getIgnoredIps());
      await purgeEventsForIp(ipToExclude);
      toast.success(`IP ${ipToExclude} excluded!`);
      loadData();
    }
  };

  const handleRemoveExcludedIp = (ipToRemove: string) => {
    removeIgnoredIp(ipToRemove);
    setIgnoredIpsList(getIgnoredIps());
    toast.success(`IP ${ipToRemove} removed from exclusion list`);
    loadData();
  };

  const handleAddCustomIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIpInput.trim()) return;
    addIgnoredIp(newIpInput.trim());
    setIgnoredIpsList(getIgnoredIps());
    purgeEventsForIp(newIpInput.trim());
    toast.success(`Added ${newIpInput.trim()} to exclusion list`);
    setNewIpInput('');
    loadData();
  };

  const handleToggleDeviceExclusion = () => {
    const nextState = !deviceExcluded;
    setDeviceExcluded(nextState);
    setDeviceExcludedState(nextState);
    if (nextState) {
      toast.success('This device is now excluded from tracking');
    } else {
      toast('Device tracking re-enabled', { icon: 'ℹ️' });
    }
  };

  // Handle Logout
  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch (err) {}
    setIsAuthenticated(false);
    setPasswordInput('');
    toast.success('Logged out successfully');
  };

  // Group events into visitor sessions
  const sessions = useMemo(() => {
    return groupEventsIntoSessions(events);
  }, [events]);

  const botSessionsCount = useMemo(() => {
    return sessions.filter((s) => s.isBot || isBotSession(s)).length;
  }, [sessions]);

  const activeSessions = useMemo(() => {
    return sessions.filter((s) => {
      if (isIpIgnored(s.ip)) return false;
      if (hideBots && (s.isBot || isBotSession(s))) return false;
      return true;
    });
  }, [sessions, hideBots, ignoredIpsList]);

  const activeEvents = useMemo(() => {
    return events.filter((ev) => {
      if (isIpIgnored(ev.ip)) return false;
      if (hideBots && (ev.isBot || isBotSession({ location: ev.location, device: ev.device }))) return false;
      return true;
    });
  }, [events, hideBots, ignoredIpsList]);

  // Filtered Sessions
  const filteredSessions = useMemo(() => {
    const now = Date.now();
    const oneDayAgo = now - 24 * 60 * 60 * 1000;

    return activeSessions.filter((session) => {
      // Type Filter
      if (filterType === 'today' && session.lastActive < oneDayAgo) return false;
      if (filterType === 'mobile' && session.device.type !== 'Mobile') return false;
      if (filterType === 'desktop' && session.device.type !== 'Desktop') return false;
      if (filterType === 'conversions') {
        const hasConversion = session.events.some((ev) =>
          ['contact_submit', 'whatsapp_click', 'cv_download'].includes(ev.type)
        );
        if (!hasConversion) return false;
      }

      // Search Filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const ipMatch = session.ip.toLowerCase().includes(q);
      const countryMatch = session.location.country.toLowerCase().includes(q);
      const cityMatch = session.location.city.toLowerCase().includes(q);
      const deviceMatch = `${session.device.browser} ${session.device.os} ${session.device.type}`.toLowerCase().includes(q);
      const actionsMatch = session.events.some((ev) => (ev.target || '').toLowerCase().includes(q));

      return ipMatch || countryMatch || cityMatch || deviceMatch || actionsMatch;
    });
  }, [activeSessions, filterType, searchQuery]);

  // Aggregate Metrics
  const stats = useMemo(() => {
    const totalViews = activeEvents.filter((e) => e.type === 'pageview').length;
    const totalClicks = activeEvents.filter((e) => e.type === 'click').length;
    const totalCvDownloads = activeEvents.filter((e) => e.type === 'cv_download').length;
    const totalWhatsApp = activeEvents.filter((e) => e.type === 'whatsapp_click').length;
    const totalContacts = activeEvents.filter((e) => e.type === 'contact_submit').length;
    const uniqueIps = new Set(activeSessions.map((s) => s.ip)).size;

    // Top Countries
    const countryCount: Record<string, { name: string; flag: string; count: number }> = {};
    activeSessions.forEach((s) => {
      const c = s.location.country || 'Unknown';
      if (!countryCount[c]) {
        countryCount[c] = { name: c, flag: s.location.flag || '🌐', count: 0 };
      }
      countryCount[c].count += 1;
    });
    const topCountries = Object.values(countryCount).sort((a, b) => b.count - a.count);

    // Device breakdown
    const devices = { Desktop: 0, Mobile: 0, Tablet: 0 };
    activeSessions.forEach((s) => {
      const type = s.device.type || 'Desktop';
      devices[type] = (devices[type] || 0) + 1;
    });

    return {
      totalViews,
      totalClicks,
      totalCvDownloads,
      totalWhatsApp,
      totalContacts,
      uniqueVisitors: activeSessions.length,
      uniqueIps,
      topCountries,
      devices
    };
  }, [activeEvents, activeSessions]);

  // Chart: Events Over Time (hourly / daily distribution)
  const timelineChartData = useMemo(() => {
    const map: Record<string, { time: string; Views: number; Clicks: number; Conversions: number }> = {};

    const sortedEvents = [...activeEvents].sort((a, b) => a.timestamp - b.timestamp);
    sortedEvents.forEach((ev) => {
      const date = new Date(ev.timestamp);
      const timeKey = `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:00`;
      if (!map[timeKey]) {
        map[timeKey] = { time: timeKey, Views: 0, Clicks: 0, Conversions: 0 };
      }
      if (ev.type === 'pageview') map[timeKey].Views += 1;
      else if (ev.type === 'click') map[timeKey].Clicks += 1;
      else if (['contact_submit', 'whatsapp_click', 'cv_download'].includes(ev.type)) {
        map[timeKey].Conversions += 1;
      }
    });

    return Object.values(map).slice(-12);
  }, [activeEvents]);

  // Chart: Device Pie
  const devicePieData = useMemo(() => {
    return [
      { name: 'Desktop', value: stats.devices.Desktop || 0, color: '#3b82f6' },
      { name: 'Mobile', value: stats.devices.Mobile || 0, color: '#10b981' },
      { name: 'Tablet', value: stats.devices.Tablet || 0, color: '#f59e0b' }
    ].filter((d) => d.value > 0);
  }, [stats.devices]);

  // Popular Actions
  const popularActions = useMemo(() => {
    const map: Record<string, number> = {};
    activeEvents.forEach((ev) => {
      if (ev.target) {
        map[ev.target] = (map[ev.target] || 0) + 1;
      }
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name: name.length > 25 ? name.slice(0, 25) + '...' : name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [activeEvents]);

  // Quick Action: Clear Data
  const handleClearData = () => {
    if (window.confirm('Are you sure you want to erase all analytics logs?')) {
      clearAllAnalytics();
      setEvents([]);
      toast.success('Analytics logs wiped clean');
    }
  };

  // Format timestamp
  const formatTime = (ts: number) => {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatRelativeTime = (ts: number) => {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 30) return 'Just now';
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  // Render Login Lock Screen if unauthenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center p-4">
        <div
          className={`w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 shadow-2xl transition-transform duration-200 ${
            isShaking ? 'animate-bounce border-red-500' : ''
          }`}
        >
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-4 text-emerald-400 shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Admin Intelligence</h1>
            <p className="text-neutral-400 text-sm mt-1">
              Enter your admin PIN to access visitor analytics & activity
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-[#111111] border border-white/10 rounded-xl px-4 py-3.5 pr-12 text-white placeholder-neutral-500 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black font-semibold py-3.5 px-4 rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-neutral-500">
            <span>Portfolio Security Gate</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Tracking Active
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Render Admin Dashboard
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white flex flex-col font-sans selection:bg-emerald-500/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#161616]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white">Visitor Intelligence</h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Live Tracking
              </span>
            </div>
            <p className="text-xs text-neutral-400">Piyush Sangam Portfolio Analytics</p>
          </div>
        </div>

        {/* Global Action Toolbar */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            onClick={loadData}
            title="Refresh Data"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-neutral-200 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <div className="h-4 w-[1px] bg-white/10 mx-1 hidden sm:block" />

          <button
            onClick={() => exportAnalyticsCSV(events)}
            title="Export CSV"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-neutral-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

          <button
            type="button"
            onClick={handleToggleDeviceExclusion}
            title={deviceExcluded ? 'This device is excluded from tracking (click to toggle)' : 'This device is being tracked (click to exclude)'}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border rounded-lg transition-colors ${
              deviceExcluded
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-white/5 border-white/10 text-neutral-400'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">{deviceExcluded ? 'Device Excluded' : 'Exclude Device'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowIpModal(true)}
            title="Manage Excluded IPs & Subnets"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-neutral-200 transition-colors"
          >
            <Ban className="w-3.5 h-3.5 text-amber-400" />
            <span>Ignored IPs ({ignoredIpsList.length})</span>
          </button>

          <button
            onClick={handleClearData}
            title="Wipe Analytics History"
            className="p-2 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 border border-white/10 hover:border-red-500/20 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleLogout}
            title="Lock Dashboard"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-red-400 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {/* Unique Visitors */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">Unique Visitors</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.uniqueVisitors}</span>
              <span className="text-[11px] text-neutral-500 block">{stats.uniqueIps} distinct IPs</span>
            </div>
          </div>

          {/* Pageviews */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">Pageviews</span>
              <Globe className="w-4 h-4 text-blue-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.totalViews}</span>
              <span className="text-[11px] text-neutral-500 block">Total views logged</span>
            </div>
          </div>

          {/* Clicks & Ctrs */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">User Clicks</span>
              <MousePointer className="w-4 h-4 text-amber-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.totalClicks}</span>
              <span className="text-[11px] text-neutral-500 block">Interactive taps</span>
            </div>
          </div>

          {/* CV Downloads */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">CV Downloads</span>
              <FileText className="w-4 h-4 text-purple-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.totalCvDownloads}</span>
              <span className="text-[11px] text-neutral-500 block">Resume views & DLs</span>
            </div>
          </div>

          {/* WhatsApp Contacts */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">WhatsApp Leads</span>
              <MessageSquare className="w-4 h-4 text-green-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.totalWhatsApp}</span>
              <span className="text-[11px] text-neutral-500 block">Chat initiations</span>
            </div>
          </div>

          {/* Contact Submissions */}
          <div className="bg-[#161616] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-neutral-400">
              <span className="text-xs font-medium">Contact Form</span>
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="mt-2">
              <span className="text-2xl font-bold text-white tracking-tight">{stats.totalContacts}</span>
              <span className="text-[11px] text-neutral-500 block">Emails dispatched</span>
            </div>
          </div>
        </div>

        {/* Analytics Tabs: Overview vs Visitors vs Live Feed */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'overview'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Insights & Charts
          </button>
          <button
            onClick={() => setActiveTab('visitors')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'visitors'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span>Visitor Sessions</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-neutral-800 text-neutral-300">
              {filteredSessions.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('feed')}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2 ${
              activeTab === 'feed'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-neutral-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span>Live Action Feed</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-400">
              {activeEvents.length}
            </span>
          </button>
        </div>

        {/* TAB 1: Insights & Charts */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Activity Timeline Chart */}
              <div className="lg:col-span-2 bg-[#161616] border border-white/10 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">Visitor Activity Over Time</h3>
                    <p className="text-xs text-neutral-400">Pageviews, clicks, and conversions distribution</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5 text-neutral-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Views
                    </span>
                    <span className="flex items-center gap-1.5 text-neutral-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Clicks
                    </span>
                    <span className="flex items-center gap-1.5 text-neutral-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Conversions
                    </span>
                  </div>
                </div>

                <div className="h-64 w-full">
                  {timelineChartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={timelineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="time" stroke="#525252" fontSize={11} tickLine={false} />
                        <YAxis stroke="#525252" fontSize={11} tickLine={false} allowDecimals={false} />
                        <RechartsTooltip
                          contentStyle={{ backgroundColor: '#1f1f1f', borderColor: '#333', borderRadius: '8px' }}
                          labelStyle={{ color: '#fff', fontWeight: 600 }}
                        />
                        <Area type="monotone" dataKey="Views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" />
                        <Area type="monotone" dataKey="Clicks" stroke="#f59e0b" fillOpacity={1} fill="url(#colorClicks)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-neutral-500 text-sm">
                      No activity recorded yet. Browse the portfolio to generate events!
                    </div>
                  )}
                </div>
              </div>

              {/* Device Split Donut */}
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white">Device Breakdown</h3>
                  <p className="text-xs text-neutral-400">Desktop vs Mobile vs Tablet</p>
                </div>

                <div className="h-48 w-full my-auto">
                  {devicePieData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={devicePieData}
                          innerRadius={50}
                          outerRadius={75}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {devicePieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip
                          contentStyle={{ backgroundColor: '#1f1f1f', borderColor: '#333', borderRadius: '8px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-neutral-500 text-sm">
                      No device data yet
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                  <div>
                    <span className="text-xs text-neutral-400 flex items-center justify-center gap-1">
                      <Laptop className="w-3.5 h-3.5 text-blue-400" /> Desktop
                    </span>
                    <p className="text-sm font-bold text-white mt-0.5">{stats.devices.Desktop || 0}</p>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 flex items-center justify-center gap-1">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Mobile
                    </span>
                    <p className="text-sm font-bold text-white mt-0.5">{stats.devices.Mobile || 0}</p>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 flex items-center justify-center gap-1">
                      <Tablet className="w-3.5 h-3.5 text-amber-400" /> Tablet
                    </span>
                    <p className="text-sm font-bold text-white mt-0.5">{stats.devices.Tablet || 0}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row: Top Countries & Most Frequent Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Top Countries */}
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">Top Visitor Geographies</h3>
                    <p className="text-xs text-neutral-400">Visitors grouped by country</p>
                  </div>
                  <Globe className="w-4 h-4 text-neutral-400" />
                </div>

                <div className="space-y-3">
                  {stats.topCountries.length > 0 ? (
                    stats.topCountries.slice(0, 6).map((c, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg leading-none">{c.flag}</span>
                          <span className="text-neutral-200 font-medium">{c.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-white/5 h-2 rounded-full overflow-hidden hidden sm:block">
                            <div
                              className="bg-emerald-500 h-full rounded-full"
                              style={{ width: `${Math.round((c.count / stats.uniqueVisitors) * 100)}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-neutral-400 min-w-8 text-right">
                            {c.count} {c.count === 1 ? 'visit' : 'visits'}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-6 text-center text-neutral-500 text-sm">No location records yet</div>
                  )}
                </div>
              </div>

              {/* Most Frequent Actions */}
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">Most Clicked & Viewed</h3>
                    <p className="text-xs text-neutral-400">What visitors interact with most</p>
                  </div>
                  <MousePointer className="w-4 h-4 text-neutral-400" />
                </div>

                <div className="space-y-3">
                  {popularActions.length > 0 ? (
                    popularActions.map((act, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-neutral-200 font-medium truncate max-w-[240px] sm:max-w-xs">
                          {act.name}
                        </span>
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-white/5 border border-white/10 text-neutral-300">
                          {act.count} times
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="py-6 text-center text-neutral-500 text-sm">No action logs recorded yet</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Visitor Sessions Explorer */}
        {activeTab === 'visitors' && (
          <div className="space-y-4">
            {/* Filter & Search Bar */}
            <div className="bg-[#161616] border border-white/10 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by IP, city, country, browser, or activity..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#101010] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                {(['all', 'today', 'desktop', 'mobile', 'conversions'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-3 py-1.5 rounded-lg capitalize transition-colors ${
                      filterType === type
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold'
                        : 'bg-white/5 text-neutral-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {type === 'conversions' ? '🎯 Key Actions' : type}
                  </button>
                ))}

                <div className="h-4 w-[1px] bg-white/10 mx-1 hidden sm:block" />

                <button
                  type="button"
                  onClick={() => setHideBots(!hideBots)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    hideBots
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                  title={hideBots ? 'Automated crawlers and health-check bots are hidden' : 'Showing all network traffic'}
                >
                  <span>{hideBots ? '🛡️ Real Humans' : '🤖 All Traffic (incl. Bots)'}</span>
                  {botSessionsCount > 0 && hideBots && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-500/30 text-emerald-200">
                      {botSessionsCount} bots hidden
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Sessions Table / List */}
            {filteredSessions.length > 0 ? (
              <div className="space-y-3">
                {filteredSessions.map((session) => {
                  const isExpanded = expandedSessionId === session.sessionId;

                  return (
                    <div
                      key={session.sessionId}
                      className="bg-[#161616] border border-white/10 rounded-xl overflow-hidden transition-all hover:border-white/20"
                    >
                      {/* Session Header Card */}
                      <div
                        onClick={() => setExpandedSessionId(isExpanded ? null : session.sessionId)}
                        className="p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer select-none"
                      >
                        {/* Visitor Info & Location */}
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <div className="text-2xl">{session.location.flag || '🌐'}</div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white text-sm">
                                {session.location.city || 'Unknown City'}, {session.location.country || 'Unknown'}
                              </span>
                              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                                {session.ip}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleExcludeIp(session.ip);
                                }}
                                title="Exclude this IP from stats & database"
                                className="text-[10px] text-neutral-400 hover:text-amber-300 hover:bg-amber-500/10 px-1.5 py-0.5 rounded border border-white/5 hover:border-amber-500/30 transition-all flex items-center gap-1"
                              >
                                <Ban className="w-2.5 h-2.5" />
                                <span>Exclude IP</span>
                              </button>
                            </div>
                            <p className="text-xs text-neutral-400 flex items-center gap-2 mt-0.5">
                              <span>{session.device.browser} on {session.device.os}</span>
                              <span>•</span>
                              <span>{session.device.type}</span>
                              {session.location.isp && (
                                <>
                                  <span>•</span>
                                  <span className="truncate max-w-[150px]">{session.location.isp}</span>
                                </>
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Action summary badge & timestamps */}
                        <div className="flex items-center gap-4 text-xs">
                          <div className="text-right hidden sm:block">
                            <span className="text-neutral-300 font-medium block">
                              {session.totalActions} activities
                            </span>
                            <span className="text-neutral-500 text-[11px]">
                              Active {formatRelativeTime(session.lastActive)}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {session.events.some((e) => e.type === 'cv_download') && (
                              <span
                                title="Downloaded CV"
                                className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[11px]"
                              >
                                CV Downloaded
                              </span>
                            )}
                            {session.events.some((e) => e.type === 'whatsapp_click') && (
                              <span
                                title="Clicked WhatsApp"
                                className="px-2 py-0.5 rounded bg-green-500/20 border border-green-500/30 text-green-300 text-[11px]"
                              >
                                WhatsApp
                              </span>
                            )}
                            {session.events.some((e) => e.type === 'contact_submit') && (
                              <span
                                title="Submitted Form"
                                className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[11px]"
                              >
                                Form Sent
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            className="p-1.5 text-neutral-400 hover:text-white rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Expanded Journey Timeline */}
                      {isExpanded && (
                        <div className="bg-[#121212] border-t border-white/10 p-5 space-y-4 animate-in fade-in duration-200">
                          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400 pb-3 border-b border-white/5">
                            <div className="flex items-center gap-4">
                              <span>
                                <strong className="text-neutral-200">First Seen:</strong>{' '}
                                {new Date(session.firstSeen).toLocaleString()}
                              </span>
                              <span>
                                <strong className="text-neutral-200">Referrer:</strong> {session.referrer}
                              </span>
                              <span>
                                <strong className="text-neutral-200">Screen:</strong> {session.device.screen}
                              </span>
                            </div>
                            <span className="text-emerald-400 font-mono text-[11px]">
                              Session ID: {session.sessionId}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                              Full Visitor Activity Timeline
                            </h4>

                            <div className="relative pl-6 space-y-3.5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                              {session.events.map((ev, idx) => {
                                let badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
                                if (ev.type === 'click') badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
                                if (ev.type === 'cv_download' || ev.type === 'cv_view')
                                  badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/30';
                                if (ev.type === 'whatsapp_click')
                                  badgeColor = 'bg-green-500/20 text-green-300 border-green-500/30';
                                if (ev.type === 'contact_submit')
                                  badgeColor = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';

                                return (
                                  <div key={idx} className="relative flex items-start justify-between gap-4 text-xs">
                                    {/* Timeline dot */}
                                    <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-neutral-900" />

                                    <div className="space-y-0.5">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${badgeColor}`}
                                        >
                                          {ev.type}
                                        </span>
                                        <span className="text-white font-medium">{ev.target || ev.type}</span>
                                      </div>
                                      <div className="text-neutral-400 text-[11px] flex items-center gap-2">
                                        <span>Page: {ev.page}</span>
                                        {ev.details?.section && <span>• Section: {ev.details.section}</span>}
                                        {ev.details?.href && (
                                          <a
                                            href={ev.details.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-emerald-400 hover:underline inline-flex items-center gap-0.5"
                                          >
                                            link <ExternalLink className="w-2.5 h-2.5" />
                                          </a>
                                        )}
                                      </div>
                                    </div>

                                    <span className="text-neutral-500 font-mono text-[11px] whitespace-nowrap">
                                      {formatTime(ev.timestamp)}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-12 text-center text-neutral-400">
                <Users className="w-8 h-8 mx-auto text-neutral-600 mb-2" />
                <p className="font-medium text-white">No visitor sessions match your filter</p>
                <p className="text-xs text-neutral-500 mt-1">
                  Try clearing your search query or adjusting your filters.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Live Action Feed */}
        {activeTab === 'feed' && (
          <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 shadow-lg">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div>
                <h3 className="text-base font-semibold text-white">Live Event Stream</h3>
                <p className="text-xs text-neutral-400">Chronological feed of every click, view, and tap</p>
              </div>
              <span className="text-xs text-neutral-500 font-mono">Showing {activeEvents.length} events</span>
            </div>

            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-2">
              {activeEvents.length > 0 ? (
                [...activeEvents]
                  .sort((a, b) => b.timestamp - a.timestamp)
                  .map((ev, i) => (
                    <div
                      key={ev.id || i}
                      className="p-3 bg-[#111111] border border-white/5 rounded-xl flex items-center justify-between gap-4 text-xs hover:border-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{ev.location?.flag || '🌐'}</span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white">{ev.target || ev.type}</span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-neutral-300 font-mono">
                              {ev.page}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 mt-0.5">
                            {ev.location?.city}, {ev.location?.country} • {ev.ip} • {ev.device?.browser} on{' '}
                            {ev.device?.os}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-neutral-400 font-mono text-[11px] block">
                          {formatTime(ev.timestamp)}
                        </span>
                        <span className="text-neutral-600 text-[10px]">{formatRelativeTime(ev.timestamp)}</span>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="py-12 text-center text-neutral-500 text-sm">
                  No live events logged yet. Visit the portfolio in another tab to see actions stream in!
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Excluded IPs Modal */}
      {showIpModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowIpModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Ban className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Excluded IPs & Devices</h3>
                <p className="text-xs text-neutral-400">Filter your own PC, mobile, or home Wi-Fi from analytics</p>
              </div>
            </div>

            <div className="p-3 bg-neutral-900/60 border border-white/5 rounded-xl text-xs text-neutral-300 space-y-1 mb-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">Exclude This Device</p>
                  <p className="text-neutral-400">Never track this browser even if your IP changes</p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleDeviceExclusion}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    deviceExcluded
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-white/5 text-neutral-400 hover:text-white border border-white/10'
                  }`}
                >
                  {deviceExcluded ? 'Active (Excluded)' : 'Include Device'}
                </button>
              </div>
            </div>

            {/* Add Custom IP / Prefix */}
            <form onSubmit={handleAddCustomIp} className="flex items-center gap-2 mb-4">
              <input
                type="text"
                placeholder="Enter IP or IPv6 prefix (e.g. 2409:40d7:100d:19eb)"
                value={newIpInput}
                onChange={(e) => setNewIpInput(e.target.value)}
                className="flex-1 bg-[#101010] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-black rounded-lg transition-colors flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Exclude</span>
              </button>
            </form>

            {/* List of Ignored IPs */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Active Excluded IP Addresses ({ignoredIpsList.length})
              </p>
              {ignoredIpsList.map((ip) => (
                <div
                  key={ip}
                  className="flex items-center justify-between p-2.5 bg-[#121212] border border-white/5 rounded-lg text-xs font-mono"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="text-white truncate max-w-[320px]">{ip}</span>
                    {ip === '2409:40d7:100d:19eb' && (
                      <span className="text-[10px] font-sans px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        PC & Mobile (Jio)
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleRemoveExcludedIp(ip)}
                    title="Remove from exclusion list"
                    className="text-neutral-500 hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setShowIpModal(false)}
                className="px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;

