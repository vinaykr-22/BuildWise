import { motion } from 'framer-motion';
import { TrendingUp, Users, Star, Eye, DollarSign, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { mockAnalytics } from '@/mock/data';
import { cn } from '@/utils/cn';

const fadeUp = { hidden: { opacity: 0, y: 12 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06 } }) };

const COLORS = ['hsl(var(--primary))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--destructive))', 'hsl(var(--muted-foreground))'];

export default function AnalyticsPage() {
  const summaryCards = [
    { icon: <Eye className="h-5 w-5" />, label: 'Profile Views', value: mockAnalytics.profileViews.reduce((s, p) => s + p.value, 0), change: '+11%', color: 'text-primary bg-primary/10' },
    { icon: <Users className="h-5 w-5" />, label: 'Total Leads', value: mockAnalytics.monthlyLeads.reduce((s, p) => s + p.value, 0), change: '+8%', color: 'text-success bg-success/10' },
    { icon: <DollarSign className="h-5 w-5" />, label: 'Total Revenue', value: `₹${(mockAnalytics.revenue.reduce((s, p) => s + p.value, 0) / 100000).toFixed(1)}L`, change: '+15%', color: 'text-primary bg-primary/10' },
    { icon: <Star className="h-5 w-5" />, label: 'Avg Rating', value: (mockAnalytics.ratings.reduce((s, p) => s + p.value, 0) / mockAnalytics.ratings.length).toFixed(1), change: '+0.2', color: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-500/10' },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }} className="space-y-6">
      <motion.div variants={fadeUp} custom={0}>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Track your business performance metrics.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} custom={i + 1} className="rounded-xl border border-border bg-card p-4 hover:shadow-soft transition-shadow">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color} mb-3`}>{s.icon}</div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{s.label}</p><span className="text-xs font-medium text-success flex items-center gap-0.5"><TrendingUp className="h-3 w-3" />{s.change}</span></div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={fadeUp} custom={5} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Revenue</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={mockAnalytics.revenue}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.15)" strokeWidth={2} /></AreaChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div variants={fadeUp} custom={6} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Monthly Leads</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockAnalytics.monthlyLeads}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div variants={fadeUp} custom={7} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Profile Views</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockAnalytics.profileViews}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} /></LineChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div variants={fadeUp} custom={8} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Ratings Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockAnalytics.ratings}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 5]} /><Tooltip /><Line type="monotone" dataKey="value" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ fill: 'hsl(var(--warning))' }} /></LineChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div variants={fadeUp} custom={9} className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Quote Acceptance Rate</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={mockAnalytics.quoteAcceptance}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Area type="monotone" dataKey="value" stroke="hsl(var(--success))" fill="hsl(var(--success) / 0.15)" strokeWidth={2} /></AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
}
