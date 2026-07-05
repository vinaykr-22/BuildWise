import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, MapPin, ShieldCheck, ShieldAlert, MoreHorizontal, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockBuilders } from '@/mock/data';

export default function BuildersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'verified' | 'pending' | 'rejected'>('all');

  const filtered = mockBuilders.filter(b => {
    if (filter === 'verified' && b.verificationStatus !== 'verified') return false;
    if (filter === 'pending' && b.verificationStatus !== 'pending') return false;
    if (filter === 'rejected' && b.verificationStatus !== 'rejected') return false;
    if (search && !b.businessName.toLowerCase().includes(search.toLowerCase()) && !b.ownerName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Builder Management</h1>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'verified', 'pending', 'rejected'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f}</button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by business name or owner..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(b => (
          <div key={b.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <img src={b.avatar} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground">{b.businessName}</h3>{b.isVerified ? <CheckCircle2 className="h-4 w-4 text-success" /> : <XCircle className="h-4 w-4 text-muted-foreground" />}</div>
                <p className="text-sm text-muted-foreground">{b.ownerName}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />{b.rating}</span><span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{b.location}</span><span>{b.projectCount} projects</span></div>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", b.verificationStatus === 'verified' ? "bg-success/10 text-success" : b.verificationStatus === 'pending' ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive")}>
                  {b.verificationStatus === 'pending' ? <ShieldAlert className="h-3 w-3 inline mr-1" /> : <ShieldCheck className="h-3 w-3 inline mr-1" />}{b.verificationStatus.replace('_', ' ')}
                </span>
                <button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"><MoreHorizontal className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
