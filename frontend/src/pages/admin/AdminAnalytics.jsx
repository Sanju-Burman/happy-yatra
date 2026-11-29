import React, { useState, useEffect } from 'react';
import {
  Users,
  MapPin,
  ClipboardCheck,
  Zap,
  TrendingUp,
  ArrowUpRight,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
} from 'lucide-react';
import { adminGetAnalytics } from '@/api.jsx';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
];

const StatCard = ({ label, value, icon, description, trend }) => (
  <div className="p-6 bg-paper">
    <div className="flex items-center justify-between gap-2 mb-3">
      <div className="flex items-center gap-2 editorial-label text-xs text-ink-muted">
        {React.createElement(icon, { size: 15, className: 'text-signal', strokeWidth: 1.75 })}
        <span>{label}</span>
      </div>
      {trend && (
        <span className="editorial-tag text-xs inline-flex items-center gap-1 px-2 py-0.5 num">
          <TrendingUp size={11} /> {trend}
        </span>
      )}
    </div>
    <p className="editorial-display num text-4xl text-ink">{value}</p>
    {description && <p className="text-xs text-ink-muted mt-1.5 editorial-label">{description}</p>}
  </div>
);

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const data = await adminGetAnalytics();
        setAnalytics(data);
      } catch (error) {
        console.error('Failed to fetch analytics', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-none" />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-[380px] rounded-none" />
          <Skeleton className="h-[380px] rounded-none" />
        </div>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="space-y-8">
      <div className="editorial-opens">
        <h1 className="editorial-display text-3xl md:text-4xl text-ink">Overview</h1>
        <p className="text-ink-2 mt-1">Platform performance and user insights.</p>
      </div>

      {/* KPI Row */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-b border-rule divide-y md:divide-y-0 md:divide-x divide-rule">
        <StatCard
          label="Total Users"
          value={analytics.totals.users}
          icon={Users}
          description="Registered travelers"
        />
        <StatCard
          label="Destinations"
          value={analytics.totals.destinations}
          icon={MapPin}
          description="Available in database"
        />
        <StatCard
          label="Surveys Done"
          value={analytics.totals.surveys}
          icon={ClipboardCheck}
          trend={`${analytics.surveyCompletionRate}% rate`}
        />
        <StatCard
          label="Trending Now"
          value={analytics.totals.trending}
          icon={Zap}
          description="Active highlights"
        />
      </div>

      {/* Main Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-rule shadow-none rounded-none bg-paper-2">
          <CardHeader>
            <CardTitle className="editorial-display text-xl flex items-center gap-2 text-ink">
              <BarChartIcon className="text-signal" size={18} /> User Signups
            </CardTitle>
            <CardDescription className="text-ink-muted">
              Daily enrollment over the last 30 days
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.signupsByDay}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-rule)" />
                  <XAxis
                    dataKey="_id"
                    tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val) => val.split('-').slice(1).join('/')}
                  />
                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-paper)',
                      borderColor: 'var(--color-rule-2)',
                      borderRadius: '0px',
                      color: 'var(--color-ink)',
                    }}
                    cursor={{ fill: 'var(--color-paper-3)' }}
                  />
                  <Bar dataKey="count" fill="var(--color-ink)" barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-rule shadow-none rounded-none bg-paper-2">
          <CardHeader>
            <CardTitle className="editorial-display text-xl flex items-center gap-2 text-ink">
              <PieChartIcon className="text-signal" size={18} /> Budget Preferences
            </CardTitle>
            <CardDescription className="text-ink-muted">
              Travel style distribution from user surveys
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.surveyBudgets}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="count"
                    nameKey="_id"
                  >
                    {analytics.surveyBudgets.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-paper)',
                      borderColor: 'var(--color-rule-2)',
                      borderRadius: '0px',
                      color: 'var(--color-ink)',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-rule shadow-none rounded-none bg-paper-2">
          <CardHeader>
            <CardTitle className="editorial-display text-xl text-ink">Top Interests</CardTitle>
            <CardDescription className="text-ink-muted">
              Common themes selected during onboarding
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.surveyInterests} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-rule)" />
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="_id"
                    type="category"
                    width={100}
                    tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--color-paper)',
                      borderColor: 'var(--color-rule-2)',
                      borderRadius: '0px',
                      color: 'var(--color-ink)',
                    }}
                    cursor={{ fill: 'var(--color-paper-3)' }}
                  />
                  <Bar dataKey="count" fill="var(--color-accent)" barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-rule shadow-none rounded-none bg-paper-2 overflow-hidden">
          <CardHeader>
            <CardTitle className="editorial-display text-xl flex items-center justify-between text-ink">
              Popular Spots
              <ArrowUpRight size={18} className="text-ink-muted" />
            </CardTitle>
            <CardDescription className="text-ink-muted">
              Most viewed destinations across the site
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="px-6 pb-6 divide-y divide-rule">
              {analytics.topDestinations.map((dest, i) => (
                <div key={dest.name} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className="editorial-label num text-xs text-ink-muted w-6">
                      0{i + 1}
                    </span>
                    <p className="font-medium text-ink">{dest.name}</p>
                    {dest.trending && (
                      <span className="editorial-tag text-xs px-2 py-0.5">Trending</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 editorial-label text-xs text-ink-muted">
                    <span className="num text-sm font-medium text-ink">{dest.viewCount}</span>
                    <span>views</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
