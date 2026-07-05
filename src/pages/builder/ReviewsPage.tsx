import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, MessageSquare, CheckCircle2, ThumbsUp, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockReviews } from '@/mock/data';

export default function ReviewsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'responded' | 'pending'>('all');
  const [reviews, setReviews] = useState(mockReviews);
  const [responding, setResponding] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');

  const filtered = reviews.filter(r => {
    if (filter === 'responded' && !r.response) return false;
    if (filter === 'pending' && r.response) return false;
    if (search && !r.customerName.toLowerCase().includes(search.toLowerCase()) && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleRespond = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, response: responseText, responseDate: new Date().toISOString() } : r));
    setResponding(null);
    setResponseText('');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Reviews</h1>
        <div className="flex items-center gap-2"><Star className="h-5 w-5 text-yellow-500 fill-yellow-500" /><span className="text-2xl font-bold text-foreground">4.8</span><span className="text-sm text-muted-foreground">({reviews.length} reviews)</span></div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'pending', 'responded'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn("rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors", filter === f ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>{f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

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
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground text-sm">{r.customerName}</h3><div className="flex items-center gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn("h-3 w-3", i < r.rating ? "text-yellow-500 fill-yellow-500" : "text-muted")} />)}</div><span className="text-xs text-muted-foreground">{r.createdAt}</span></div>
                {r.projectTitle && <p className="text-xs text-muted-foreground">Project: {r.projectTitle}</p>}
                <p className="font-medium text-foreground text-sm mt-1">{r.title}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{r.comment}</p>

                {r.response && (
                  <div className="mt-3 rounded-lg bg-primary/5 p-3 border border-primary/10">
                    <div className="flex items-center gap-2 mb-1"><MessageSquare className="h-3 w-3 text-primary" /><span className="text-xs font-medium text-primary">Your Response</span><span className="text-xs text-muted-foreground">{r.responseDate}</span></div>
                    <p className="text-sm text-foreground">{r.response}</p>
                  </div>
                )}

                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><ThumbsUp className="h-3 w-3" />{r.helpful} found helpful</span>
                  {r.isVerified && <span className="flex items-center gap-1 text-xs text-success"><CheckCircle2 className="h-3 w-3" />Verified Review</span>}
                </div>
              </div>

              {!r.response && (
                <div className="flex flex-col gap-2">
                  {responding === r.id ? (
                    <div className="space-y-2">
                      <textarea value={responseText} onChange={e => setResponseText(e.target.value)} rows={3} placeholder="Write your response..." className="w-64 rounded-lg border border-input bg-background px-3 py-2 text-xs outline-none resize-none" />
                      <div className="flex gap-1"><button onClick={() => handleRespond(r.id)} disabled={!responseText.trim()} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">Submit</button><button onClick={() => { setResponding(null); setResponseText(''); }} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent">Cancel</button></div>
                    </div>
                  ) : (
                    <button onClick={() => setResponding(r.id)} className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"><MessageSquare className="h-3 w-3" /> Respond</button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
