import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Crown, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface Props {
  children: React.ReactNode;
  required?: 'pro' | 'business';
  fallback?: React.ReactNode;
}

export default function RequireSubscription({ children, required = 'pro' }: Props) {
  const { user, hasAccess } = useAuthStore();
  const navigate = useNavigate();

  if (hasAccess()) return <>{children}</>;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-border bg-card p-12 text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5">
        <Crown className="h-10 w-10 text-primary" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">Premium Feature</h2>
      <p className="text-muted-foreground max-w-md mx-auto mb-2">
        {user && user.subscription?.plan === 'free'
          ? 'Upgrade to Pro to contact builders, request quotes, and access premium features.'
          : !user
            ? 'Sign in to access this feature.'
            : 'This feature requires an active subscription.'}
      </p>
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
        <Sparkles className="h-4 w-4 text-primary" />
        <span>Starting at just ₹499/month</span>
      </div>
      <div className="flex items-center justify-center gap-3">
        {!user && (
          <button onClick={() => navigate('/login')} className="rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors">
            Sign In
          </button>
        )}
        <button onClick={() => navigate('/pricing')} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
          {user ? 'Upgrade Now' : 'See Plans'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
