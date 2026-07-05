import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Mail, ShieldCheck, UserX, MoreHorizontal, User, HardHat, Star } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockBuilders, mockAdminStats } from '@/mock/data';
import type { UserRole } from '@/types';

const mockUsers = [
  { id: 'cust-001', name: 'John Carter', email: 'john@example.com', role: 'customer' as UserRole, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', isVerified: true, joined: '2024-01-15', projects: 2 },
  { id: 'cust-002', name: 'Emily Davis', email: 'emily@example.com', role: 'customer' as UserRole, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', isVerified: true, joined: '2024-03-22', projects: 1 },
  { id: 'cust-003', name: 'Michael Chen', email: 'michael@example.com', role: 'customer' as UserRole, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', isVerified: false, joined: '2024-06-10', projects: 0 },
  ...mockBuilders.map(b => ({
    id: b.id, name: b.ownerName, email: `${b.ownerName.toLowerCase().replace(' ', '.')}@example.com`, role: 'builder' as UserRole,
    avatar: b.avatar, isVerified: b.isVerified, joined: '2024-02-01', projects: b.projectCount,
  })),
  { id: 'admin-001', name: 'Alex Rivera', email: 'admin@buildwise.com', role: 'admin' as UserRole, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', isVerified: true, joined: '2023-11-01', projects: 0 },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');

  const filtered = mockUsers.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const roleCounts = { all: mockUsers.length, customer: mockUsers.filter(u => u.role === 'customer').length, builder: mockUsers.filter(u => u.role === 'builder').length, admin: mockUsers.filter(u => u.role === 'admin').length };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">User Management</h1>

      <div className="flex gap-2 flex-wrap">
        {(['all', 'customer', 'builder', 'admin'] as const).map(r => (
          <button key={r} onClick={() => setRoleFilter(r)} className={cn("rounded-lg px-4 py-2 text-sm font-medium transition-colors", roleFilter === r ? "bg-primary text-primary-foreground" : "border border-input text-foreground hover:bg-accent")}>
            {r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1)} ({roleCounts[r]})
          </button>
        ))}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users by name or email..." className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm outline-none" />
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-4 font-medium text-foreground">User</th><th className="text-left p-4 font-medium text-foreground">Email</th><th className="text-left p-4 font-medium text-foreground">Role</th><th className="text-left p-4 font-medium text-foreground">Status</th><th className="text-left p-4 font-medium text-foreground">Joined</th><th className="text-right p-4 font-medium text-foreground">Actions</th></tr></thead>
            <tbody className="divide-y divide-border">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4"><div className="flex items-center gap-3"><img src={u.avatar} alt="" className="h-9 w-9 rounded-lg object-cover" /><span className="font-medium text-foreground">{u.name}</span></div></td>
                  <td className="p-4 text-muted-foreground">{u.email}</td>
                  <td className="p-4">
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", u.role === 'admin' ? "bg-destructive/10 text-destructive" : u.role === 'builder' ? "bg-primary/10 text-primary" : "bg-secondary text-secondary-foreground")}>
                      {u.role === 'admin' ? <Star className="h-3 w-3" /> : u.role === 'builder' ? <HardHat className="h-3 w-3" /> : <User className="h-3 w-3" />}{u.role}
                    </span>
                  </td>
                  <td className="p-4">{u.isVerified ? <span className="flex items-center gap-1 text-success text-xs font-medium"><ShieldCheck className="h-3 w-3" />Verified</span> : <span className="text-muted-foreground text-xs">Unverified</span>}</td>
                  <td className="p-4 text-muted-foreground text-xs">{u.joined}</td>
                  <td className="p-4 text-right"><button className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"><MoreHorizontal className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
