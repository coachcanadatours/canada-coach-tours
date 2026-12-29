"use client";

import { useState, useEffect, useCallback, FormEvent } from "react";
import {
  Lock,
  LogOut,
  RefreshCw,
  Download,
  Calendar,
  TrendingUp,
  Users,
  Inbox,
  Search,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Mail,
  Bus,
  Activity,
  Eye,
  Globe,
  Smartphone,
  Monitor,
  BarChart3,
} from "lucide-react";
import type {
  DailyEnquiryStats,
  EnquiryRecord,
  EnquiryStatus,
} from "@/lib/enquiries";
import type { TrafficSummary } from "@/lib/traffic";
import { SITE_CONFIG } from "@/data/site";

const STATUS_BADGE_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-maple-50 text-maple-700 border-maple-200",
  contacted: "bg-sky-50 text-sky-800 border-sky-200",
  quoted: "bg-amber-50 text-amber-800 border-amber-200",
  booked: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function AdminEnquiriesDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [daysWindow, setDaysWindow] = useState<14 | 30>(14);
  const [loadingData, setLoadingData] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [stats, setStats] = useState<DailyEnquiryStats | null>(null);
  const [traffic, setTraffic] = useState<TrafficSummary | null>(null);
  const [firestoreWarning, setFirestoreWarning] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDateFilter, setSelectedDateFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchTraffic = useCallback(async (days: number) => {
    try {
      const res = await fetch(`/api/traffic?days=${days}`, { cache: "no-store" });
      if (res.status === 401) return;
      const data = (await res.json()) as {
        traffic?: TrafficSummary;
        warning?: string | null;
      };
      if (data.traffic) {
        setTraffic(data.traffic);
      }
    } catch {
      // ignore transient poll failures
    }
  }, []);

  const fetchEnquiries = useCallback(
    async (days: number) => {
      setLoadingData(true);
      try {
        const [enqRes, trafficRes] = await Promise.all([
          fetch(`/api/enquiries?days=${days}`, { cache: "no-store" }),
          fetch(`/api/traffic?days=${days}`, { cache: "no-store" }),
        ]);

        if (enqRes.status === 401) {
          setAuthenticated(false);
          return;
        }
        const enqData = (await enqRes.json()) as {
          enquiries: EnquiryRecord[];
          stats: DailyEnquiryStats;
          firestoreWarning: string | null;
        };
        setEnquiries(enqData.enquiries || []);
        setStats(enqData.stats || null);
        setFirestoreWarning(enqData.firestoreWarning || null);

        if (trafficRes.ok) {
          const trafficData = (await trafficRes.json()) as {
            traffic?: TrafficSummary;
          };
          if (trafficData.traffic) {
            setTraffic(trafficData.traffic);
          }
        }
      } finally {
        setLoadingData(false);
      }
    },
    []
  );

  // Auto-refresh live visitor count every 20 seconds while dashboard is open
  useEffect(() => {
    if (!authenticated) return;
    const timer = window.setInterval(() => {
      void fetchTraffic(daysWindow);
    }, 20_000);
    return () => window.clearInterval(timer);
  }, [authenticated, daysWindow, fetchTraffic]);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated: boolean;
          configured: boolean;
        };
        setAuthenticated(Boolean(data.authenticated));
        setConfigured(Boolean(data.configured));
        if (data.authenticated) {
          void fetchEnquiries(daysWindow);
        }
      } finally {
        setAuthLoading(false);
      }
    }
    void checkAuth();
  }, [fetchEnquiries, daysWindow]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || "Invalid passcode.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await fetchEnquiries(daysWindow);
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEnquiries([]);
    setStats(null);
    setTraffic(null);
  }

  async function handleStatusChange(id: string, nextStatus: EnquiryStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
        );
        void fetchEnquiries(daysWindow);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  function handleExportCsv() {
    const headers = [
      "Submitted Date (ET)",
      "Reference",
      "Status",
      "Full Name",
      "Organization",
      "Phone",
      "Email",
      "Service Type",
      "Pickup",
      "Destination",
      "Departure Date",
      "Passengers",
      "Vehicle",
      "Coaches",
      "Notes",
    ];
    const escape = (val: string | number | null | undefined) => {
      const str = String(val ?? "");
      return `"${str.replace(/"/g, '""')}"`;
    };
    const rows = filteredEnquiries.map((e) =>
      [
        e.submittedDate,
        e.referenceNumber,
        e.status,
        e.fullName,
        e.organization,
        e.phone,
        e.email,
        e.tripType,
        e.pickup,
        e.destination,
        e.departureDate,
        e.passengers,
        e.vehicleName,
        e.estimatedCoaches,
        e.notes,
      ]
        .map(escape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `coach-canada-tours-enquiries-${stats?.torontoToday || "export"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredEnquiries = enquiries.filter((item) => {
    if (selectedDateFilter && item.submittedDate !== selectedDateFilter) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = [
        item.referenceNumber,
        item.fullName,
        item.organization,
        item.email,
        item.phone,
        item.pickup,
        item.destination,
        item.tripType,
        item.vehicleName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (authLoading) {
    return (
      <section className="py-24 bg-sand-50 min-h-[70vh] flex items-center justify-center">
        <div className="text-slate-500 text-sm font-medium">Loading dispatch portal...</div>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="py-20 bg-sand-50 min-h-[75vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-navy-900 text-white flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7 text-maple-500" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-navy-900">
              Daily Enquiries Backend
            </h1>
            <p className="text-sm text-slate-500">
              {SITE_CONFIG.parentCompany} • Internal Dispatch Portal
            </p>
          </div>

          {!configured && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1">
              <div className="font-bold">Admin Passcode Not Configured</div>
              <p>
                Set <code className="font-mono font-semibold">ADMIN_DASHBOARD_PASSWORD</code> in
                your Vercel Project Environment Variables (or local <code>.env.local</code>) to
                enable sign-in.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
              >
                Dispatch Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin passcode"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
              />
            </div>

            {loginError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn || !configured}
              className="w-full py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {loggingIn ? "Signing In..." : "Sign In to Enquiries Dashboard"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const maxDailyCount = Math.max(
    1,
    ...(stats?.dailySeries.map((b) => b.count) ?? [1])
  );
  const maxDailyVisitors = Math.max(
    1,
    ...(traffic?.dailySeries.map((b) => b.uniqueVisitors) ?? [1])
  );
  const conversionRate7d =
    traffic && traffic.last7DaysVisitors > 0 && stats
      ? ((stats.last7DaysCount / traffic.last7DaysVisitors) * 100).toFixed(1)
      : "0.0";

  return (
    <section className="py-10 sm:py-14 bg-sand-50 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-navy-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-maple-400">
              {SITE_CONFIG.parentCompany} • Live Dispatch Analytics
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
              Live Traffic &amp; Daily Enquiries Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Canadian Eastern Time (Pickering, ON) • Today:{" "}
              <strong className="text-white">{stats?.torontoToday || "—"}</strong> • Live count
              auto-refreshes every 20s
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchEnquiries(daysWindow)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-maple-600 hover:bg-maple-700 disabled:opacity-50 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-600 hover:bg-white/10 text-xs sm:text-sm font-semibold text-slate-200 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Firestore Permissions Diagnostic Helper (shown only if Firestore blocks read) */}
        {firestoreWarning && (
          <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 text-sm text-amber-950 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              Firebase Firestore Access Notice
            </div>
            <p className="text-xs sm:text-sm">
              Firestore returned: <code className="font-mono">{firestoreWarning}</code>. Make sure
              your Firestore Database is created in Firebase Console (
              <strong>coach-canada-tours</strong>) and allows server/app access to the{" "}
              <code className="font-mono font-semibold">quoteRequests</code> collection:
            </p>
            <pre className="bg-navy-950 text-slate-100 rounded-xl p-3.5 text-xs overflow-x-auto">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /quoteRequests/{docId} {
      allow read, write: if true;
    }
  }
}`}
            </pre>
          </div>
        )}

        {/* LIVE VISITORS & WEBSITE TRAFFIC OVERVIEW */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-lg text-navy-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              Live Website Visitors &amp; Traffic (Bot-Filtered)
            </h2>
            {traffic?.updatedAtIso && (
              <span className="text-xs text-slate-500">
                Active window: last 2 mins • Auto-refreshing
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Live Right Now Card */}
            <div className="bg-navy-950 text-white rounded-2xl border border-navy-800 p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  Live Right Now
                </span>
                <Globe className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2">
                {traffic?.liveNowCount ?? 0}
              </div>
              <div className="text-xs text-slate-300 mt-1">
                {traffic && traffic.livePages.length > 0
                  ? `Active across ${traffic.livePages.length} page${traffic.livePages.length > 1 ? "s" : ""}`
                  : "No active sessions in last 2m"}
              </div>
            </div>

            {/* Visitors Today */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Visitors Today</span>
                <Eye className="w-4 h-4 text-sky-600" />
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
                {traffic?.todayVisitors ?? 0}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {traffic?.todayPageViews ?? 0} page views • Yesterday: {traffic?.yesterdayVisitors ?? 0}
              </div>
            </div>

            {/* Last 7 / 30 Days Visitors */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Visitors (7 Days)</span>
                <BarChart3 className="w-4 h-4 text-navy-700" />
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
                {traffic?.last7DaysVisitors ?? 0}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                30d: {traffic?.last30DaysVisitors ?? 0} • All-time: {traffic?.allTimeVisitors ?? 0}
              </div>
            </div>

            {/* Conversion & Device Split */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>7-Day Quote Rate</span>
                <TrendingUp className="w-4 h-4 text-maple-600" />
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
                {conversionRate7d}%
              </div>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3 h-3" /> {traffic?.mobileSharePct ?? 0}%
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Monitor className="w-3 h-3" /> {traffic?.desktopSharePct ?? 0}%
                </span>
              </div>
            </div>
          </div>

          {/* Live Active Pages Strip (only shown when people are live) */}
          {traffic && traffic.livePages.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-3.5 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-emerald-900 uppercase tracking-wider">
                Viewing Now:
              </span>
              {traffic.livePages.map((lp) => (
                <span
                  key={lp.path}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-emerald-200 text-navy-900 font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{lp.count}</span>
                  <span className="font-mono text-[11px] text-slate-600">{lp.path}</span>
                </span>
              ))}
            </div>
          )}

          {/* Daily Visitors Chart + Top Visited Pages */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display font-bold text-lg text-navy-900">
                    Daily Unique Visitors ({daysWindow} Days)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Real human sessions per day (Canadian Eastern Time)
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  All-time views: {traffic?.allTimePageViews ?? 0}
                </span>
              </div>

              <div className="overflow-x-auto pb-2">
                <div
                  className="flex items-end gap-2 h-44 min-w-[520px] pt-5 px-1"
                  role="img"
                  aria-label="Daily website visitors bar chart"
                >
                  {(traffic?.dailySeries ?? []).map((day) => {
                    const pct = Math.max(
                      4,
                      Math.round((day.uniqueVisitors / maxDailyVisitors) * 100)
                    );
                    const isToday = day.dateKey === traffic?.torontoToday;
                    return (
                      <div
                        key={day.dateKey}
                        title={`${day.label}: ${day.uniqueVisitors} unique visitors (${day.pageViews} page views)`}
                        className="flex-1 flex flex-col items-center gap-1.5"
                      >
                        <span
                          className={`text-[11px] font-bold ${
                            day.uniqueVisitors > 0 ? "text-navy-900" : "text-slate-300"
                          }`}
                        >
                          {day.uniqueVisitors}
                        </span>
                        <div className="w-full h-28 flex items-end justify-center">
                          <div
                            className={`w-full max-w-[28px] rounded-t-lg transition-all ${
                              isToday
                                ? "bg-emerald-600"
                                : day.uniqueVisitors > 0
                                  ? "bg-sky-600"
                                  : "bg-slate-200"
                            }`}
                            style={{ height: `${day.uniqueVisitors > 0 ? pct : 6}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">
                          {day.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-navy-900">
                  Top Visited Pages ({daysWindow}d)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Most-viewed routes on coachcanadatours.ca
                </p>
                <div className="mt-4 space-y-2.5">
                  {traffic && traffic.topPages.length > 0 ? (
                    traffic.topPages.slice(0, 7).map((pg) => (
                      <div
                        key={pg.path}
                        className="flex items-center justify-between gap-2 text-xs sm:text-sm"
                      >
                        <span className="font-mono text-xs text-slate-700 truncate">
                          {pg.path}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-sand-50 border border-slate-200 font-bold text-navy-900 shrink-0 text-xs">
                          {pg.views}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400">
                      Page traffic will populate automatically as visitors browse the site.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards (Enquiries) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Enquiries Today</span>
              <Calendar className="w-4 h-4 text-maple-600" />
            </div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
              {stats?.todayCount ?? 0}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {stats?.todayPassengers ?? 0} total passengers today
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Yesterday</span>
              <Inbox className="w-4 h-4 text-navy-700" />
            </div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
              {stats?.yesterdayCount ?? 0}
            </div>
            <div className="text-xs text-slate-500 mt-1">Previous day volume (ET)</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Last 7 Days</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
              {stats?.last7DaysCount ?? 0}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Last 30 days: {stats?.last30DaysCount ?? 0}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>All-Time Enquiries</span>
              <Users className="w-4 h-4 text-sky-600" />
            </div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2">
              {stats?.totalCount ?? 0}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {stats?.totalPassengers ?? 0} total passengers requested
            </div>
          </div>
        </div>

        {/* Daily Bar Chart + Service Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-navy-900">
                  Daily Enquiries Volume
                </h2>
                <p className="text-xs text-slate-500">
                  Click any day bar to filter the enquiries table below
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-sand-50 text-xs font-semibold">
                {([14, 30] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDaysWindow(d);
                      void fetchEnquiries(d);
                    }}
                    className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                      daysWindow === d
                        ? "bg-navy-900 text-white"
                        : "text-slate-600 hover:text-navy-900"
                    }`}
                  >
                    Last {d} Days
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div
                className="flex items-end gap-2 h-52 min-w-[520px] pt-6 px-1"
                role="img"
                aria-label="Daily enquiries bar chart"
              >
                {(stats?.dailySeries ?? []).map((day) => {
                  const pct = Math.max(4, Math.round((day.count / maxDailyCount) * 100));
                  const isToday = day.dateKey === stats?.torontoToday;
                  const isSelected = selectedDateFilter === day.dateKey;
                  return (
                    <button
                      key={day.dateKey}
                      type="button"
                      onClick={() =>
                        setSelectedDateFilter(isSelected ? "" : day.dateKey)
                      }
                      title={`${day.label}: ${day.count} enquiries (${day.passengers} passengers)`}
                      className="flex-1 flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span
                        className={`text-[11px] font-bold ${
                          day.count > 0 ? "text-navy-900" : "text-slate-300"
                        }`}
                      >
                        {day.count}
                      </span>
                      <div className="w-full h-36 flex items-end justify-center">
                        <div
                          className={`w-full max-w-[28px] rounded-t-lg transition-all ${
                            isSelected
                              ? "bg-emerald-600 ring-2 ring-emerald-300"
                              : isToday
                                ? "bg-maple-600 group-hover:bg-maple-700"
                                : day.count > 0
                                  ? "bg-navy-800 group-hover:bg-navy-700"
                                  : "bg-slate-200 group-hover:bg-slate-300"
                          }`}
                          style={{ height: `${day.count > 0 ? pct : 6}%` }}
                        />
                      </div>
                      <span
                        className={`text-[10px] font-medium whitespace-nowrap ${
                          isToday ? "text-maple-600 font-bold" : "text-slate-500"
                        }`}
                      >
                        {day.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="font-display font-bold text-lg text-navy-900 mb-3">
                Pipeline Status
              </h2>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                {(["new", "contacted", "quoted", "booked"] as EnquiryStatus[]).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(statusFilter === st ? "all" : st)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        statusFilter === st
                          ? "ring-2 ring-navy-900 border-navy-900"
                          : STATUS_BADGE_STYLES[st]
                      }`}
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wide">
                        {st}
                      </div>
                      <div className="font-display font-extrabold text-xl mt-0.5">
                        {stats?.byStatus[st] ?? 0}
                      </div>
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-lg text-navy-900 mb-3">
                By Service Type
              </h2>
              {stats && stats.byTripType.length > 0 ? (
                <ul className="space-y-2 text-xs sm:text-sm">
                  {stats.byTripType.slice(0, 6).map((row) => (
                    <li
                      key={row.tripType}
                      className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0"
                    >
                      <span className="text-slate-700 truncate">{row.tripType}</span>
                      <span className="font-bold text-navy-900 shrink-0">{row.count}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">No enquiries recorded yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Enquiries Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl text-navy-900">
                Recent Quote Enquiries ({filteredEnquiries.length})
              </h2>
              {selectedDateFilter && (
                <button
                  type="button"
                  onClick={() => setSelectedDateFilter("")}
                  className="text-xs font-semibold text-maple-600 hover:underline mt-0.5 cursor-pointer"
                >
                  Filtered to {selectedDateFilter} — Clear date filter ×
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, route, ref #..."
                  className="pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm text-navy-900 bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="quoted">Quoted</option>
                <option value="booked">Booked</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredEnquiries.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-sm space-y-2">
                <CheckCircle2 className="w-8 h-8 text-slate-300 mx-auto" />
                <p>No enquiries match your current filter.</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-sand-50 text-slate-600 border-b border-slate-200">
                    <th className="py-3 px-4 font-semibold">Date / Ref</th>
                    <th className="py-3 px-4 font-semibold">Customer</th>
                    <th className="py-3 px-4 font-semibold">Route &amp; Travel Date</th>
                    <th className="py-3 px-4 font-semibold">Fleet &amp; Pax</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredEnquiries.map((item) => (
                    <tr key={item.id} className="hover:bg-sand-50/50 align-top">
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-bold text-navy-900">{item.submittedDate}</div>
                        <div className="text-[11px] font-mono text-slate-500">
                          {item.referenceNumber}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-navy-900">{item.fullName}</div>
                        {item.organization && (
                          <div className="text-xs text-slate-500">{item.organization}</div>
                        )}
                        <div className="mt-1 flex flex-col gap-0.5 text-xs text-slate-600">
                          <a
                            href={`tel:${item.phone}`}
                            className="inline-flex items-center gap-1 hover:text-maple-600"
                          >
                            <Phone className="w-3 h-3" /> {item.phone}
                          </a>
                          <a
                            href={`mailto:${item.email}`}
                            className="inline-flex items-center gap-1 hover:text-maple-600"
                          >
                            <Mail className="w-3 h-3" /> {item.email}
                          </a>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-navy-900">
                          {item.pickup} → {item.destination}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.tripType} • Depart: {item.departureDate || "Flexible"}
                          {item.returnDate ? ` → ${item.returnDate}` : ""}
                        </div>
                        {item.notes && (
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2 max-w-md">
                            {item.notes}
                          </p>
                        )}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-semibold text-navy-900 inline-flex items-center gap-1">
                          <Bus className="w-3.5 h-3.5 text-maple-600" />
                          {item.estimatedCoaches} × {item.vehicleName}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {item.passengers} passengers
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <select
                          aria-label={`Status for ${item.referenceNumber}`}
                          disabled={updatingId === item.id}
                          value={item.status}
                          onChange={(e) =>
                            void handleStatusChange(item.id, e.target.value as EnquiryStatus)
                          }
                          className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold uppercase cursor-pointer ${
                            STATUS_BADGE_STYLES[item.status]
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="quoted">Quoted</option>
                          <option value="booked">Booked</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
