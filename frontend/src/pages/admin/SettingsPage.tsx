import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Mail, Phone, Lock, Bell } from 'lucide-react';

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [siteName, setSiteName] = useState('BuildWise');
  const [siteDescription, setSiteDescription] = useState('AI-powered construction marketplace connecting customers with verified builders.');
  const [supportEmail, setSupportEmail] = useState('support@buildwise.com');
  const [supportPhone, setSupportPhone] = useState('+1 (555) 123-4567');
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 600);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Platform Settings</h1>

      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground"><Globe className="h-5 w-5 text-primary" /> General</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Site Name</label><input value={siteName} onChange={e => setSiteName(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Support Email</label><input value={supportEmail} onChange={e => setSupportEmail(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
          <div className="sm:col-span-2"><label className="text-sm font-medium text-foreground mb-1.5 block">Site Description</label><textarea value={siteDescription} onChange={e => setSiteDescription(e.target.value)} rows={3} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none resize-none" /></div>
          <div><label className="text-sm font-medium text-foreground mb-1.5 block">Support Phone</label><input value={supportPhone} onChange={e => setSupportPhone(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" /></div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground"><Lock className="h-5 w-5 text-primary" /> Maintenance</h2>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={maintenanceMode} onChange={e => setMaintenanceMode(e.target.checked)} className="h-5 w-5 rounded border-input text-primary focus:ring-primary" />
          <div><p className="text-sm font-medium text-foreground">Maintenance Mode</p><p className="text-xs text-muted-foreground">When enabled, only admins can access the platform.</p></div>
        </label>
      </div>

      <button onClick={handleSave} disabled={saving} className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2">
        <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </motion.div>
  );
}
