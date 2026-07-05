import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Flag, User, HardHat, MessageSquare, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Report {
  id: string; type: 'builder' | 'user' | 'review' | 'other'; reporterName: string;
  targetName: string; reason: string; description: string; status: 'open' | 'resolved' | 'dismissed'; createdAt: string;
}

const mockReports: Report[] = [
  { id: 'rep-001', type: 'builder', reporterName: 'John Carter', targetName: 'Premier Builders', reason: 'False advertising', description: 'Claims certifications they do not have.', status: 'open', createdAt: '2024-07-10' },
  { id: 'rep-002', type: 'review', reporterName: 'Sarah Mitchell', targetName: 'Emily Davis', reason: 'Fake review', description: 'This customer never hired us but left a negative review.', status: 'open', createdAt: '2024-07-12' },
  { id: 'rep-003', type: 'user', reporterName: 'Admin', targetName: 'Michael Chen', reason: 'Suspicious activity', description: 'Multiple accounts detected from same IP.', status: 'resolved', createdAt: '2024-06-28' },
];

export default function ReportsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved' | 'dismissed'>('all');
  const [reports, setReports] = useState(mockReports);

  const filtered = reports.filter(r => {
    if (filter !== 'all' && r.status !== filter) return false;
    if (search && !r.targetName.toLowerCase().includes(search.toLowerCase()) && !r.reason.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = (id: string, status: 'resolved' | 'dismissed') => {
    setReports(reports.map(r => r.id === id ? { ...r, status } : r));
  };

  const typeIcon = (type: string) => {
    if (type === 'builder') return <HardHat className="h-4 w-4" />;
    if (type === 'user') return <User className="h-4 w-4" />;
    if (type === 'review') return <MessageSquare className="h-4 w-4" />;
    return <Flag className="h-4 w-4" />;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Reports</h1>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'open', 'resolved', 'dismissed'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f}</button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search reports..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(r => (
          <div key={r.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", r.status === 'open' ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>{typeIcon(r.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground text-sm capitalize">{r.reason}</h3><span className={cn("rounded-full px-2 py-0.5 text-xs font-medium capitalize", r.status === 'open' ? "bg-destructive/10 text-destructive" : r.status === 'resolved' ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>{r.status}</span></div>
                <p className="text-xs text-muted-foreground mt-1">Reported by {r.reporterName} against <strong>{r.targetName}</strong></p>
                <p className="text-sm text-foreground mt-1">{r.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{r.createdAt}</p>
              </div>
              {r.status === 'open' && (
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(r.id, 'resolved')} className="flex items-center gap-1 rounded-lg bg-success px-3 py-1.5 text-xs font-medium text-white hover:bg-success/90 transition-colors"><CheckCircle2 className="h-3 w-3" /> Resolve</button>
                  <button onClick={() => updateStatus(r.id, 'dismissed')} className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"><XCircle className="h-3 w-3" /> Dismiss</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
