import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Trash2, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockReviews } from '@/mock/data';

export default function ReviewsPage() {
  const [search, setSearch] = useState('');
  const [reviews, setReviews] = useState(mockReviews);

  const filtered = reviews.filter(r => {
    if (search && !r.customerName.toLowerCase().includes(search.toLowerCase()) && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.comment.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleVerified = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, isVerified: !r.isVerified } : r));
  };

  const handleRemove = (id: string) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Review Moderation</h1>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search reviews..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(r => (
          <div key={r.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <img src={r.customerAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face'} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground text-sm">{r.customerName}</h3><div className="flex items-center gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn("h-3 w-3", i < r.rating ? "text-yellow-500 fill-yellow-500" : "text-muted")} />)}</div></div>
                <p className="font-medium text-foreground text-sm mt-1">{r.title}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{r.comment}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span>{r.createdAt}</span>
                  <span className={cn("rounded-full px-2 py-0.5", r.isVerified ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>{r.isVerified ? 'Verified' : 'Unverified'}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleVerified(r.id)} className={cn("flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors", r.isVerified ? "border border-border text-foreground hover:bg-accent" : "bg-success text-white hover:bg-success/90")}>
                  <CheckCircle2 className="h-3 w-3" /> {r.isVerified ? 'Unverify' : 'Verify'}
                </button>
                <button onClick={() => handleRemove(r.id)} className="flex items-center gap-1 rounded-lg bg-destructive px-3 py-1.5 text-xs font-medium text-white hover:bg-destructive/90 transition-colors"><Trash2 className="h-3 w-3" /> Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
