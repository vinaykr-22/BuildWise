import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, FolderKanban, MapPin, Calendar, MoreHorizontal, Clock, CheckCircle2, PauseCircle, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

const mockProjects = [
  { id: 'bp-001', title: 'Modern Hillside Residence', client: 'John Carter', location: 'San Francisco, CA', status: 'in_progress', progress: 65, startDate: '2024-03-01', estimatedEnd: '2024-09-15', budget: 450000 },
  { id: 'bp-002', title: 'Downtown Office Renovation', client: 'Emily Davis', location: 'Los Angeles, CA', status: 'planning', progress: 15, startDate: '2024-06-01', estimatedEnd: '2024-12-01', budget: 280000 },
  { id: 'bp-003', title: 'Luxury Smart Home', client: 'Michael Chen', location: 'Austin, TX', status: 'on_hold', progress: 30, startDate: '2024-02-15', estimatedEnd: '2024-08-15', budget: 750000 },
  { id: 'bp-004', title: 'Eco-Friendly Community Center', client: 'Sarah Mitchell', location: 'Portland, OR', status: 'completed', progress: 100, startDate: '2023-09-01', estimatedEnd: '2024-03-01', budget: 520000 },
];

const statusConfig = {
  planning: { icon: Clock, color: 'bg-warning/10 text-warning' },
  in_progress: { icon: FolderKanban, color: 'bg-primary/10 text-primary' },
  on_hold: { icon: PauseCircle, color: 'bg-muted text-muted-foreground' },
  completed: { icon: CheckCircle2, color: 'bg-success/10 text-success' },
  cancelled: { icon: XCircle, color: 'bg-destructive/10 text-destructive' },
};

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const filtered = mockProjects.filter(p => {
    if (filter !== 'all' && p.status !== filter) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.client.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">My Projects</h1>
        <button className="flex items-center gap-1 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"><Plus className="h-4 w-4" /> New Project</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all', 'planning', 'in_progress', 'on_hold', 'completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f.replace('_', ' ')}</button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map(p => {
          const config = statusConfig[p.status as keyof typeof statusConfig];
          const StatIcon = config?.icon || FolderKanban;
          return (
            <div key={p.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-foreground">{p.title}</h3>
                <button className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"><MoreHorizontal className="h-4 w-4" /></button>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{p.client}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3"><span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{p.location}</span><span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{p.startDate}</span></div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1"><span className="text-foreground font-medium">{p.progress}%</span><span className="text-muted-foreground">₹{(p.budget / 100000).toFixed(1)}L</span></div>
                <div className="w-full bg-muted rounded-full h-2"><div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${p.progress}%` }} /></div>
              </div>
              <div className="flex items-center justify-between">
                <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", config?.color)}><StatIcon className="h-3 w-3" />{p.status.replace('_', ' ')}</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
