import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Bell, Shield, Eye, EyeOff } from 'lucide-react';

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('Sarah Mitchell');
  const [email, setEmail] = useState('sarah@premierbuilds.com');
  const [phone, setPhone] = useState('+1 (555) 987-6543');
  const [notifyNewLead, setNotifyNewLead] = useState(true);
  const [notifyQuote, setNotifyQuote] = useState(true);
  const [notifyMessages, setNotifyMessages] = useState(true);
  const [notifyWeekly, setNotifyWeekly] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 600);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Account Settings</h1>

      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground"><User className="h-5 w-5 text-primary" /> Profile</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label><input value={name} onChange={e => setName(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Email</label><input value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label><input value={phone} onChange={e => setPhone(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground"><Bell className="h-5 w-5 text-primary" /> Notifications</h2>
        {[
          { label: 'New Lead Alerts', desc: 'Get notified when a new lead is available', state: notifyNewLead, set: setNotifyNewLead },
          { label: 'Quote Updates', desc: 'Notifications when quotes are accepted or rejected', state: notifyQuote, set: setNotifyQuote },
          { label: 'Messages', desc: 'Get notified when customers send you messages', state: notifyMessages, set: setNotifyMessages },
          { label: 'Weekly Summary', desc: 'Receive a weekly summary of your business activity', state: notifyWeekly, set: setNotifyWeekly },
        ].map(n => (
          <label key={n.label} className="flex items-center justify-between gap-3 cursor-pointer">
            <div><p className="text-sm font-medium text-foreground">{n.label}</p><p className="text-xs text-muted-foreground">{n.desc}</p></div>
            <input type="checkbox" checked={n.state} onChange={e => n.set(e.target.checked)} className="h-5 w-5 rounded border-input text-primary focus:ring-primary" />
          </label>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground"><Shield className="h-5 w-5 text-primary" /> Privacy</h2>
        <p className="text-sm text-muted-foreground">Manage your profile visibility and data sharing preferences.</p>
        <div className="flex gap-3">
          <button className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">Change Password</button>
          <button className="rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors">Download My Data</button>
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2">
        <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </motion.div>
  );
}
