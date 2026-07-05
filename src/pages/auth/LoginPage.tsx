import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Building2, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading, loginAs, user } = useAuthStore();
  const navigate = useNavigate();

  const getDashboardPath = (role?: string) => {
    switch (role) {
      case 'customer': return '/dashboard';
      case 'builder': return '/builder/dashboard';
      case 'admin': return '/admin';
      default: return '/dashboard';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const result = await login(email, password);
      // Navigate after login - check store or use the returned data
      setTimeout(() => {
        const u = useAuthStore.getState().user;
        navigate(getDashboardPath(u?.role));
      }, 100);
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || 'Invalid email or password. Try demo login below.');
    }
  };

  const handleGoogleSignIn = () => {
    // Mock Google sign-in - auto login as customer demo user
    loginAs('customer');
    setTimeout(() => {
      navigate('/dashboard');
    }, 200);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center py-12 px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Building2 className="h-6 w-6" /></div><span className="text-2xl font-bold text-foreground">BuildWise</span></Link>
          <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
          <p className="text-muted-foreground mt-1">Sign in to your account to continue</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded-xl bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">{error}</div>}
            <div><label className="block text-sm font-medium text-foreground mb-1.5">Email</label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-ring" /></div></div>
            <div><label className="block text-sm font-medium text-foreground mb-1.5">Password</label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-10 text-sm focus:ring-2 focus:ring-ring" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="rounded border-input" /> Remember me</label>
              <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={isLoading} className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">{isLoading ? 'Signing in...' : <>Sign in <ArrowRight className="h-4 w-4" /></>}</button>
          </form>
          <div className="relative my-6"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div><div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div></div>
          <button onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium text-foreground hover:bg-accent transition-colors">
            <svg className="h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Sign in with Google
          </button>
          {/* Quick demo login */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center mb-3">Quick demo access</p>
            <div className="flex gap-2">
              {(['customer', 'builder', 'admin'] as const).map(role => (
                <button key={role} onClick={() => { loginAs(role); navigate(role === 'customer' ? '/dashboard' : role === 'builder' ? '/builder/dashboard' : '/admin'); }} className="flex-1 rounded-lg border border-border py-2 text-xs font-medium text-foreground hover:bg-accent transition-colors capitalize">{role}</button>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">Don't have an account? <Link to="/signup" className="text-primary font-medium hover:underline">Sign up</Link></p>
      </motion.div>
    </div>
  );
}
