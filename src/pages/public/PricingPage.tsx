import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, Crown, Sparkles, Zap, Shield } from 'lucide-react';
import { cn } from '@/utils/cn';
import { SUBSCRIPTION_PLANS } from '@/constants';

export default function PricingPage() {
  const navigate = useNavigate();

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
          <h1 className="text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Start free and upgrade as your needs grow. No hidden fees, no surprises.</p>
        </motion.div>

        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-12">
          <Crown className="h-4 w-4 text-primary" />
          <span>Pro plan includes unlimited builder contacts and quote requests</span>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SUBSCRIPTION_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "rounded-2xl border bg-card p-8 relative flex flex-col",
                plan.isPopular ? "border-primary shadow-glow scale-105" : "border-border"
              )}
            >
              {plan.isPopular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground whitespace-nowrap">Most Popular</div>}
              <div className="flex items-center gap-2 mb-2">
                {plan.tier === 'free' ? <Zap className="h-5 w-5 text-muted-foreground" /> : plan.tier === 'pro' ? <Crown className="h-5 w-5 text-primary" /> : <Shield className="h-5 w-5 text-primary" />}
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.priceDisplay}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/signup')}
                className={cn(
                  "w-full rounded-xl py-3 text-sm font-semibold transition-colors",
                  plan.isPopular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border text-foreground hover:bg-accent"
                )}
              >
                {plan.ctaText}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-card p-8 max-w-3xl mx-auto text-center">
          <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Already have an account?</h2>
          <p className="text-muted-foreground mb-4">Sign in to manage your subscription or upgrade your plan.</p>
          <button onClick={() => navigate('/login')} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            Sign In to Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}
