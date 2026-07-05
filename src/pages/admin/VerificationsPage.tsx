import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, XCircle, FileText, ExternalLink, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockVerificationRequests } from '@/mock/data';

export default function VerificationsPage() {
  const [search, setSearch] = useState('');
  const [requests, setRequests] = useState(mockVerificationRequests);

  const filtered = requests.filter(r => {
    if (search && !r.businessName.toLowerCase().includes(search.toLowerCase()) && !r.builderName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleApprove = (id: string) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'verified' as const } : r));
  };

  const handleReject = (id: string) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'rejected' as const } : r));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Verification Requests</h1>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by business name..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="space-y-4">
        {filtered.map(vr => (
          <div key={vr.id} className="rounded-xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
            <div className="flex items-start gap-4">
              <img src={vr.builderAvatar} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2"><h3 className="font-semibold text-foreground">{vr.businessName}</h3><span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", vr.status === 'verified' ? "bg-success/10 text-success" : vr.status === 'rejected' ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning")}>{vr.status.replace('_', ' ')}</span></div>
                <p className="text-sm text-muted-foreground">{vr.builderName}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground"><Clock className="h-3 w-3" />Submitted {vr.submittedAt}</div>
              </div>
              <div className="flex flex-col gap-2">
                {vr.documents.length > 0 && (
                  <div className="space-y-1 mb-2">
                    {vr.documents.map(doc => (
                      <div key={doc.id} className="flex items-center gap-2 text-xs text-muted-foreground"><FileText className="h-3 w-3" /><span>{doc.name}</span><ExternalLink className="h-3 w-3" /></div>
                    ))}
                  </div>
                )}
                {vr.status === 'pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => handleApprove(vr.id)} className="flex items-center gap-1 rounded-lg bg-success px-3 py-1.5 text-xs font-medium text-white hover:bg-success/90 transition-colors"><CheckCircle2 className="h-3 w-3" /> Approve</button>
                    <button onClick={() => handleReject(vr.id)} className="flex items-center gap-1 rounded-lg bg-destructive px-3 py-1.5 text-xs font-medium text-white hover:bg-destructive/90 transition-colors"><XCircle className="h-3 w-3" /> Reject</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
