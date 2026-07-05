import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Upload, FileText, CheckCircle2, XCircle, AlertCircle, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface DocItem {
  id: string; name: string; type: string; status: 'pending' | 'approved' | 'rejected';
}

export default function VerificationPage() {
  const [status] = useState<'unsubmitted' | 'pending' | 'verified' | 'rejected'>('pending');
  const [documents, setDocuments] = useState<DocItem[]>([
    { id: 'doc-1', name: 'Business License.pdf', type: 'license', status: 'approved' },
    { id: 'doc-2', name: 'Insurance Certificate.pdf', type: 'insurance', status: 'pending' },
    { id: 'doc-3', name: 'Contractor License.pdf', type: 'license', status: 'pending' },
  ]);

  const addDoc = () => {
    setDocuments([...documents, { id: 'doc-' + Date.now(), name: 'New Document.pdf', type: 'other', status: 'pending' }]);
  };

  const removeDoc = (id: string) => {
    setDocuments(documents.filter(d => d.id !== id));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Verification</h1>

      <div className={cn("rounded-xl border p-6", status === 'verified' ? "border-success/30 bg-success/5" : status === 'rejected' ? "border-destructive/30 bg-destructive/5" : "border-border bg-card")}>
        <div className="flex items-center gap-4">
          <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl", status === 'verified' ? "bg-success/10" : status === 'rejected' ? "bg-destructive/10" : "bg-warning/10")}>
            {status === 'verified' ? <CheckCircle2 className="h-8 w-8 text-success" /> : status === 'rejected' ? <XCircle className="h-8 w-8 text-destructive" /> : status === 'pending' ? <AlertCircle className="h-8 w-8 text-warning" /> : <ShieldCheck className="h-8 w-8 text-muted-foreground" />}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground capitalize">{status === 'unsubmitted' ? 'Not Submitted' : status} Verification</h2>
            <p className="text-sm text-muted-foreground">
              {status === 'verified' ? 'Your identity has been verified. You can now access all platform features.' :
               status === 'rejected' ? 'Your verification was rejected. Please review the feedback and resubmit.' :
               status === 'pending' ? 'Your documents are being reviewed. This typically takes 1-3 business days.' :
               'Submit your business documents to become a verified builder.'}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /><h2 className="text-lg font-semibold text-foreground">Documents</h2></div>
          <button onClick={addDoc} className="flex items-center gap-1 rounded-lg border border-input px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent transition-colors"><Plus className="h-3 w-3" /> Add Document</button>
        </div>

        <div className="space-y-3">
          {documents.map(doc => (
            <div key={doc.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground text-sm">{doc.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{doc.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", doc.status === 'approved' ? "bg-success/10 text-success" : doc.status === 'rejected' ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning")}>{doc.status}</span>
                <ExternalLink className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" />
                {doc.status !== 'approved' && <button onClick={() => removeDoc(doc.id)} className="p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {status !== 'verified' && status !== 'pending' && (
        <button className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
          <Upload className="h-4 w-4" /> Submit for Verification
        </button>
      )}
    </motion.div>
  );
}
