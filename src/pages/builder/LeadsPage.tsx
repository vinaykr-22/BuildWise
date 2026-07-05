import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, Phone, MapPin, DollarSign, Calendar, MessageSquare, FileText, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockLeads } from '@/mock/data';

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');
  const [leads, setLeads] = useState(mockLeads);

  const filtered = leads.filter(l => {
    if (filter !== 'all' && l.status !== filter) return false;
    if (search && !l.customerName.toLowerCase().includes(search.toLowerCase()) && !l.projectType.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = (id: string, status: 'contacted' | 'quoted' | 'won' | 'lost') => {
    setLeads(leads.map(l => l.id === id ? { ...l, status } : l));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Leads</h1>

      <div className="flex gap-2 flex-wrap">
        {['all', 'new', 'contacted', 'quoted', 'won', 'lost'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f}</button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(l => (
          <div key={l.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <img src={l.customerAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face'} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground">{l.customerName}</h3><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", l.priority === 'high' ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>{l.priority} priority</span></div>
                <p className="text-sm text-muted-foreground">{l.projectType}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{l.projectDescription}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{l.location}</span>
                  <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />₹{l.budget.min.toLocaleString('en-IN')} - ₹{l.budget.max.toLocaleString('en-IN')}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{l.timeline}</span>
                  <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{l.customerEmail}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", l.status === 'new' ? "bg-primary/10 text-primary" : l.status === 'contacted' ? "bg-warning/10 text-warning" : l.status === 'quoted' ? "bg-purple-500/10 text-purple-500" : l.status === 'won' ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>{l.status}</span>
                {l.status === 'new' && <button onClick={() => updateStatus(l.id, 'contacted')} className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"><MessageSquare className="h-3 w-3" /> Contact</button>}
                {l.status === 'contacted' && <button onClick={() => updateStatus(l.id, 'quoted')} className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"><FileText className="h-3 w-3" /> Send Quote</button>}
                {l.status === 'quoted' && <div className="flex gap-1"><button onClick={() => updateStatus(l.id, 'won')} className="flex items-center gap-1 rounded-lg bg-success px-3 py-1.5 text-xs font-medium text-white hover:bg-success/90"><CheckCircle2 className="h-3 w-3" /> Won</button><button onClick={() => updateStatus(l.id, 'lost')} className="flex items-center gap-1 rounded-lg bg-destructive px-3 py-1.5 text-xs font-medium text-white hover:bg-destructive/90"><XCircle className="h-3 w-3" /> Lost</button></div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
