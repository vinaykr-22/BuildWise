import { useState, useRef } from 'react';
import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Camera, Save } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
  });

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSaving(true);
    updateProfile({
      name: form.name,
      phone: form.phone,
      location: form.location,
      avatar: avatarPreview || user?.avatar,
    });
    setTimeout(() => setSaving(false), 600);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <img
              src={avatarPreview || user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'}
              alt=""
              className="h-24 w-24 rounded-2xl object-cover ring-4 ring-border"
            />
            <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="h-8 w-8 text-white" />
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{user?.name}</h2>
            <p className="text-muted-foreground capitalize">{user?.role}</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="flex-1 bg-transparent text-sm outline-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input value={form.email} disabled className="flex-1 bg-transparent text-sm outline-none opacity-60" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Add your phone number" className="flex-1 bg-transparent text-sm outline-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Location</label>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Add your location" className="flex-1 bg-transparent text-sm outline-none" />
            </div>
          </div>
        </div>
        <button onClick={handleSave} disabled={saving} className="mt-6 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2">
          <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </motion.div>
  );
}
