import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, DollarSign, Clock, User, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockQuotes } from '@/mock/data';

export default function QuotesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const filtered = mockQuotes.filter(q => {
    if (filter !== 'all' && q.status !== filter) return false;
    if (search && !q.projectTitle.toLowerCase().includes(search.toLowerCase()) && !q.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Quotes</h1>

      <div className="flex gap-2 flex-wrap">
        {['all', 'pending', 'accepted', 'rejected', 'expired'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f}</button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search quotes..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(q => (
          <div key={q.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <img src={q.builderAvatar} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground">{q.projectTitle}</h3><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", q.status === 'pending' ? "bg-warning/10 text-warning" : q.status === 'accepted' ? "bg-success/10 text-success" : q.status === 'rejected' ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>{q.status}</span></div>
                <p className="text-sm text-muted-foreground">Client: {q.customerName}</p>
                <p className="text-xs text-muted-foreground mt-1">{q.projectDescription}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />₹{q.price.toLocaleString('en-IN')}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{q.timeline}</span>
                  <span className="flex items-center gap-1"><User className="h-3 w-3" />{q.customerName}</span>
                  {q.aiScore && <span className="rounded bg-primary/10 text-primary px-1.5 py-0.5">AI Score: {q.aiScore}%</span>}
                </div>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span>Materials: {q.materials}</span>
                  <span>Warranty: {q.warranty}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"><Eye className="h-3 w-3" /> View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
