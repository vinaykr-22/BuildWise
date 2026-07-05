import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, TrendingUp, AlertTriangle, Star, MapPin, DollarSign, Clock, ArrowRight, Search, Sliders } from 'lucide-react';
import { cn } from '@/utils/cn';
import { mockBuilders } from '@/mock/data';
import type { AIRecommendation } from '@/types';

function computeRecommendations(projectType: string, maxBudget: number): AIRecommendation[] {
  return mockBuilders
    .filter(b => {
      if (maxBudget > 0 && (b.minProjectBudget || 0) > maxBudget) return false;
      if (projectType && !b.specializations.some(s => s.toLowerCase().includes(projectType.toLowerCase()))) return false;
      return true;
    })
    .map(b => {
      const budgetMatch = maxBudget > 0 ? Math.min(100, (maxBudget / ((b.maxProjectBudget || 1) * 1.2)) * 100) : 50;
      const ratingScore = (b.rating / 5) * 25;
      const experienceScore = Math.min(25, (b.experience / 20) * 25);
      const completionScore = (b.completionRate / 100) * 25;
      const verifiedBonus = b.isVerified ? 10 : 0;
      const premiumBonus = b.isPremium ? 5 : 0;
      const matchScore = Math.min(99, Math.round(budgetMatch * 0.3 + ratingScore * 0.25 + experienceScore * 0.2 + completionScore * 0.25 + verifiedBonus + premiumBonus));

      const strengths: string[] = [];
      if (b.isVerified) strengths.push('Verified builder');
      if (b.rating >= 4.8) strengths.push('Top-rated');
      if (b.completionRate >= 95) strengths.push('High completion rate');
      if (b.experience >= 10) strengths.push(`${b.experience}+ years experience`);
      if (b.isPremium) strengths.push('Premium listed');

      let riskLevel: 'low' | 'medium' | 'high' = 'low';
      if (b.rating < 4.0) riskLevel = 'high';
      else if (b.completionRate < 90) riskLevel = 'medium';

      return {
        id: 'rec-' + b.id,
        builder: b,
        matchScore,
        reason: `Strong match based on ${b.specializations.slice(0, 2).join(', ')} expertise, ${b.rating} rating, and ${b.experience} years of experience in ${b.location}.`,
        estimatedBudget: { min: b.minProjectBudget || 0, max: Math.round((b.maxProjectBudget || 500000) * 1.2) },
        estimatedTimeline: `${Math.max(6, b.experience > 10 ? 10 : 14)}-${Math.max(12, b.experience > 10 ? 16 : 20)} months`,
        riskLevel,
        strengths,
        considerations: b.isPremium ? ['Premium pricing may apply'] : [],
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}

const PROJECT_TYPES = ['Residential', 'Commercial', 'Renovation', 'Green Building', 'Luxury Homes', 'Smart Homes'];

export default function RecommendationsPage() {
  const [projectType, setProjectType] = useState('');
  const [maxBudget, setMaxBudget] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const recommendations = useMemo(() => computeRecommendations(projectType, maxBudget), [projectType, maxBudget]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">AI Recommendations</h1>
            <p className="text-muted-foreground">Builders matched to your project requirements</p>
          </div>
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 rounded-xl border border-input px-4 py-2 text-sm font-medium text-foreground hover:bg-accent transition-colors">
          <Sliders className="h-4 w-4" /> Refine
        </button>
      </div>

      {showFilters && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="rounded-xl border border-border bg-card p-4 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Project Type</label>
            <select value={projectType} onChange={e => setProjectType(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm">
              <option value="">All Project Types</option>
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">Max Budget (₹)</label>
            <input type="number" value={maxBudget || ''} onChange={e => setMaxBudget(parseInt(e.target.value) || 0)} placeholder="No limit" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          </div>
        </motion.div>
      )}

      {recommendations.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <Search className="h-12 w-12 mx-auto mb-3 text-muted-foreground/30" />
          <h2 className="text-xl font-semibold text-foreground mb-2">No Matches Found</h2>
          <p className="text-muted-foreground max-w-md mx-auto">Try adjusting your project type or budget to find matching builders.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-muted-foreground">Found {recommendations.length} builder{recommendations.length !== 1 ? 's' : ''} matching your criteria</p>
          {recommendations.map((rec, i) => (
            <motion.div key={rec.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-soft-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img src={rec.builder.avatar} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><h3 className="text-lg font-semibold text-foreground">{rec.builder.businessName}</h3></div>
                    <p className="text-sm text-muted-foreground">{rec.builder.ownerName} • {rec.builder.location}</p>
                    <div className="flex items-center gap-2 mt-1"><Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /><span className="text-sm font-medium">{rec.builder.rating}</span><span className="text-xs text-muted-foreground">({rec.builder.reviewCount} reviews)</span></div>
                  </div>
                  <div className="text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                      <span className="text-2xl font-bold text-primary">{rec.matchScore}%</span>
                    </div>
                    <p className="text-xs text-primary font-medium mt-1">AI Match</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{rec.reason}</p>
                <div className="grid sm:grid-cols-3 gap-3 mb-4">
                  <div className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1"><DollarSign className="h-3 w-3" />Budget</div>
                    <p className="text-sm font-medium text-foreground">₹{rec.estimatedBudget.min.toLocaleString('en-IN')} - ₹{rec.estimatedBudget.max.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1"><Clock className="h-3 w-3" />Timeline</div>
                    <p className="text-sm font-medium text-foreground">{rec.estimatedTimeline}</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1"><AlertTriangle className="h-3 w-3" />Risk</div>
                    <p className={cn("text-sm font-medium capitalize", rec.riskLevel === 'low' ? 'text-success' : rec.riskLevel === 'medium' ? 'text-warning' : 'text-destructive')}>{rec.riskLevel}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap mb-4">{rec.strengths.map(s => <span key={s} className="rounded-full bg-success/10 text-success px-2.5 py-0.5 text-xs font-medium">✓ {s}</span>)}</div>
                <div className="flex gap-3">
                  <Link to={`/builders/${rec.builder.id}`} className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground text-center hover:bg-primary/90 transition-colors">View Profile</Link>
                  <button className="rounded-xl border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors">Request Quote</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
