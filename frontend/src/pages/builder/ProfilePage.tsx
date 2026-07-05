import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { Camera, Plus, Trash2, Save, Image, Star, Briefcase, Award, ExternalLink } from 'lucide-react';
import type { GalleryImage, Certification } from '@/types';

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  images: GalleryImage[];
  completionDate: string;
  category: string;
}

export default function BuilderProfilePage() {
  const { user } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    businessName: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    description: '',
    shortBio: '',
    experience: 0,
    hourlyRate: 0,
  });

  const [portfolio, setPortfolio] = useState<PortfolioProject[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', category: '', completionDate: '' });

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const addPortfolioProject = () => {
    if (!newProject.title) return;
    setPortfolio([...portfolio, {
      id: 'port-' + Date.now(),
      ...newProject,
      images: [],
    }]);
    setNewProject({ title: '', description: '', category: '', completionDate: '' });
    setShowAddProject(false);
  };

  const removeProject = (id: string) => {
    setPortfolio(portfolio.filter(p => p.id !== id));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 600);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Builder Profile</h1>

      {/* Profile Information */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-6">Business Information</h2>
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
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{user?.name}</h2>
            <p className="text-muted-foreground capitalize">{user?.role}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Business Name</label>
            <input value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Location</label>
            <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, State" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-foreground mb-1.5 block">Short Bio</label>
            <textarea value={form.shortBio} onChange={e => setForm({ ...form, shortBio: e.target.value })} rows={2} placeholder="Brief description of your business" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none resize-none" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-foreground mb-1.5 block">Full Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} placeholder="Describe your experience, specialties, and what makes your business unique..." className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none resize-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Years of Experience</label>
            <input type="number" value={form.experience} onChange={e => setForm({ ...form, experience: parseInt(e.target.value) || 0 })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Hourly Rate ($)</label>
            <input type="number" value={form.hourlyRate} onChange={e => setForm({ ...form, hourlyRate: parseInt(e.target.value) || 0 })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none" />
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary" /><h2 className="text-lg font-semibold text-foreground">Portfolio</h2></div>
          <button onClick={() => setShowAddProject(!showAddProject)} className="flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            <Plus className="h-4 w-4" /> Add Project
          </button>
        </div>

        {showAddProject && (
          <div className="mb-6 rounded-xl bg-muted/50 p-4 space-y-3">
            <input value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })} placeholder="Project title" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none" />
            <textarea value={newProject.description} onChange={e => setNewProject({ ...newProject, description: e.target.value })} rows={2} placeholder="Project description" className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none resize-none" />
            <div className="grid grid-cols-2 gap-3">
              <input value={newProject.category} onChange={e => setNewProject({ ...newProject, category: e.target.value })} placeholder="Category (e.g. Residential)" className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none" />
              <input type="date" value={newProject.completionDate} onChange={e => setNewProject({ ...newProject, completionDate: e.target.value })} className="rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none" />
            </div>
            <div className="flex gap-2">
              <button onClick={addPortfolioProject} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">Add to Portfolio</button>
              <button onClick={() => setShowAddProject(false)} className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors">Cancel</button>
            </div>
          </div>
        )}

        {portfolio.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Image className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No portfolio projects yet. Add your completed projects to showcase your work.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {portfolio.map(p => (
              <div key={p.id} className="rounded-xl border border-border p-4 hover:shadow-soft transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{p.title}</h3>
                  <button onClick={() => removeProject(p.id)} className="p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{p.description}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {p.category && <span className="rounded-md bg-secondary px-2 py-0.5">{p.category}</span>}
                  {p.completionDate && <span>{p.completionDate}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certifications */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-6"><Award className="h-5 w-5 text-primary" /><h2 className="text-lg font-semibold text-foreground">Certifications & Licenses</h2></div>
        <div className="space-y-3">
          {certifications.length === 0 ? (
            <p className="text-sm text-muted-foreground">No certifications added yet.</p>
          ) : (
            certifications.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div>
                  <p className="font-medium text-foreground text-sm">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.issuer} • {c.year}</p>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </div>
            ))
          )}
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2">
        <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Profile'}
      </button>
    </motion.div>
  );
}
