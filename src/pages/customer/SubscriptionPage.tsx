import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Crown, CheckCircle2, XCircle, CreditCard, Calendar, Shield, Zap, Bell, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuthStore } from '@/store/authStore';
import { SUBSCRIPTION_PLANS, formatPrice } from '@/constants';
import type { SubscriptionPlanTier } from '@/types';

export default function SubscriptionPage() {
  const { user, setSubscription } = useAuthStore();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlanTier>(
    user?.subscription?.plan === 'free' || !user?.subscription?.plan ? 'pro' : user.subscription.plan
  );
  const [processing, setProcessing] = useState(false);

  const currentPlan = user?.subscription?.plan || 'free';
  const isSubscribed = user?.subscription?.status === 'active' && currentPlan !== 'free';

  const handleSubscribe = () => {
    setProcessing(true);
    setSubscription(selectedPlan, 'active');
    setTimeout(() => setProcessing(false), 800);
  };

  const handleCancel = () => {
    if (!user?.subscription) return;
    setSubscription(currentPlan as SubscriptionPlanTier, 'cancelled');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Subscription</h1>
          <p className="text-muted-foreground">Manage your plan and billing</p>
        </div>
        {isSubscribed && (
          <div className="flex items-center gap-2 rounded-xl bg-success/10 px-4 py-2">
            <Crown className="h-5 w-5 text-success" />
            <span className="text-sm font-medium text-success capitalize">{currentPlan} Plan Active</span>
          </div>
        )}
      </div>

      {/* Current Plan Overview */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4"><CreditCard className="h-5 w-5 text-primary" /> Current Plan</h2>
        {isSubscribed ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div><p className="font-medium text-foreground capitalize">{currentPlan} Plan</p><p className="text-sm text-muted-foreground">{user?.subscription?.endDate ? `Renews on ${new Date(user.subscription.endDate).toLocaleDateString('en-IN')}` : 'Active'}</p></div>
              <span className="rounded-full bg-success/10 text-success px-3 py-1 text-xs font-medium">Active</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground"><Calendar className="h-4 w-4" />Auto-renew: {user?.subscription?.autoRenew ? 'Enabled' : 'Disabled'}</div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => navigate('/pricing')} className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">Change Plan</button>
              <button onClick={handleCancel} className="rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors">Cancel Subscription</button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-3"><XCircle className="h-5 w-5 text-destructive" /><div><p className="font-medium text-foreground">Free Plan</p><p className="text-sm text-muted-foreground">Browse builders with limited features</p></div></div>
            <button onClick={() => navigate('/pricing')} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"><Sparkles className="h-4 w-4" /> Upgrade to Pro</button>
          </div>
        )}
      </div>

      {/* All Plans */}
      <div className="grid md:grid-cols-3 gap-4">
        {SUBSCRIPTION_PLANS.filter(p => p.tier !== 'free').map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            onClick={() => setSelectedPlan(plan.tier as SubscriptionPlanTier)}
            className={cn(
              "rounded-xl border-2 p-6 cursor-pointer transition-all hover:shadow-soft-md",
              selectedPlan === plan.tier
                ? "border-primary bg-primary/5"
                : "border-border bg-card hover:border-primary/30",
              plan.isPopular && "relative"
            )}
          >
            {plan.isPopular && (
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">Most Popular</span>
            )}
            <div className="flex items-center gap-2 mb-2"><Shield className={cn("h-5 w-5", selectedPlan === plan.tier ? "text-primary" : "text-muted-foreground")} /><h3 className="font-semibold text-foreground">{plan.name}</h3></div>
            <p className="text-3xl font-bold text-foreground mb-1">{plan.priceDisplay}</p>
            <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
            <ul className="space-y-2 mb-6">
              {plan.features.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground"><CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />{f}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {selectedPlan !== currentPlan && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={handleSubscribe} disabled={processing} className="w-full rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            {processing ? 'Processing...' : `Subscribe to ${SUBSCRIPTION_PLANS.find(p => p.tier === selectedPlan)?.name} — ${SUBSCRIPTION_PLANS.find(p => p.tier === selectedPlan)?.priceDisplay}`}
          </button>
        </motion.div>
      )}

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground mb-4"><Shield className="h-5 w-5 text-primary" /> What You Get</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: <Zap className="h-6 w-6" />, title: 'Unlimited Access', desc: 'Contact builders and request unlimited quotes' },
            { icon: <Sparkles className="h-6 w-6" />, title: 'AI Recommendations', desc: 'Advanced matching with detailed builder insights' },
            { icon: <Bell className="h-6 w-6" />, title: 'Priority Support', desc: 'Get faster responses from our support team' },
          ].map(item => (
            <div key={item.title} className="rounded-xl bg-muted/50 p-4 text-center">
              <div className="flex justify-center mb-2 text-primary">{item.icon}</div>
              <h3 className="font-medium text-foreground text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
