import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, HardHat, ShieldCheck, DollarSign, FileText, AlertTriangle, TrendingUp, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { mockAdminStats, mockVerificationRequests } from '@/mock/data';

const fadeUp = { hidden: { opacity: 0, y: 12 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06 } }) };

export default function DashboardPage() {
  const stats = [
    { icon: <Users className="h-5 w-5" />, label: 'Total Users', value: mockAdminStats.totalUsers.toLocaleString(), change: '+8%', color: 'text-primary bg-primary/10' },
    { icon: <HardHat className="h-5 w-5" />, label: 'Total Builders', value: mockAdminStats.totalBuilders.toLocaleString(), change: '+5%', color: 'text-success bg-success/10' },
    { icon: <ShieldCheck className="h-5 w-5" />, label: 'Pending Verifications', value: mockAdminStats.pendingVerifications, change: '+3', color: 'text-warning bg-warning/10' },
    { icon: <DollarSign className="h-5 w-5" />, label: 'Revenue', value: `₹${(mockAdminStats.totalRevenue / 100000).toFixed(1)}L`, change: '+12%', color: 'text-primary bg-primary/10' },
    { icon: <FileText className="h-5 w-5" />, label: 'Total Projects', value: mockAdminStats.totalProjects, change: '+4', color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10' },
    { icon: <AlertTriangle className="h-5 w-5" />, label: 'Open Reports', value: mockAdminStats.totalReports, change: '-2', color: 'text-destructive bg-destructive/10' },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.06 } } }} className="space-y-6">
      <motion.div variants={fadeUp} custom={0}>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform overview at a glance.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} variants={fadeUp} custom={i + 1} className="rounded-xl border border-border bg-card p-4 hover:shadow-soft transition-shadow">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color} mb-3`}>{s.icon}</div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{s.label}</p><span className="text-xs font-medium text-success flex items-center gap-0.5"><TrendingUp className="h-3 w-3" />{s.change}</span></div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={fadeUp} custom={7} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockAdminStats.userGrowth}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div variants={fadeUp} custom={8} className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Revenue Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockAdminStats.revenueGrowth}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} /><YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} /><Tooltip /><Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} /></LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div variants={fadeUp} custom={9} className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-semibold text-foreground">Pending Verification Requests</h3>
          <Link to="/admin/verifications" className="text-sm text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></Link>
        </div>
        <div className="divide-y divide-border">
          {mockVerificationRequests.slice(0, 3).map(vr => (
            <div key={vr.id} className="p-4 flex items-center gap-4">
              <img src={vr.builderAvatar} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{vr.businessName}</p>
                <p className="text-xs text-muted-foreground">{vr.builderName} • {vr.documents.length} documents</p>
              </div>
              <span className="rounded-full bg-warning/10 text-warning px-2.5 py-0.5 text-xs font-medium capitalize">{vr.status.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
