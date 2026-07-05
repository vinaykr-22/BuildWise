import type { SubscriptionPlanTier } from '@/types';

export const APP_NAME = 'BuildWise';
export const APP_TAGLINE = 'Smart Building. Right Partners.';
export const APP_DESCRIPTION =
  'India\'s AI-powered construction marketplace connecting homeowners with verified builders, architects, and contractors.';

export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_CODE = 'INR';

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Builders', path: '/builders' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
] as const;

export const CUSTOMER_NAV_LINKS = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Search Builders', path: '/search', icon: 'Search' },
  { label: 'Recommendations', path: '/recommendations', icon: 'Sparkles' },
  { label: 'Saved Builders', path: '/saved-builders', icon: 'Heart' },
  { label: 'Quotes', path: '/quotes', icon: 'FileText' },
  { label: 'Projects', path: '/projects', icon: 'FolderKanban' },
  { label: 'Chat', path: '/chat', icon: 'MessageSquare' },
  { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  { label: 'Subscription', path: '/subscription', icon: 'Crown' },
] as const;

export const BUILDER_NAV_LINKS = [
  { label: 'Dashboard', path: '/builder/dashboard', icon: 'LayoutDashboard' },
  { label: 'Profile', path: '/builder/profile', icon: 'UserCircle' },
  { label: 'Projects', path: '/builder/projects', icon: 'FolderKanban' },
  { label: 'Leads', path: '/builder/leads', icon: 'Users' },
  { label: 'Quotes', path: '/builder/quotes', icon: 'FileText' },
  { label: 'Reviews', path: '/builder/reviews', icon: 'Star' },
  { label: 'Analytics', path: '/builder/analytics', icon: 'BarChart3' },
  { label: 'Verification', path: '/builder/verification', icon: 'ShieldCheck' },
] as const;

export const ADMIN_NAV_LINKS = [
  { label: 'Dashboard', path: '/admin', icon: 'LayoutDashboard' },
  { label: 'Users', path: '/admin/users', icon: 'Users' },
  { label: 'Builders', path: '/admin/builders', icon: 'HardHat' },
  { label: 'Verifications', path: '/admin/verifications', icon: 'ShieldCheck' },
  { label: 'Reports', path: '/admin/reports', icon: 'Flag' },
  { label: 'Reviews', path: '/admin/reviews', icon: 'Star' },
] as const;

export const PROJECT_TYPES = [
  'Residential Construction',
  'Commercial Construction',
  'Renovation',
  'Interior Design',
  'Landscape',
  'Roofing',
  'Plumbing',
  'Electrical',
  'Painting',
  'Flooring',
  'Kitchen Remodel',
  'Bathroom Remodel',
  'Extension',
  'Custom Build',
] as const;

export const SPECIALIZATIONS = [
  'Residential',
  'Commercial',
  'Industrial',
  'Renovation',
  'Green Building',
  'Smart Homes',
  'Luxury Homes',
  'Modular Construction',
  'Historic Restoration',
  'Sustainable Building',
  'Vastu Compliant',
  'Affordable Housing',
] as const;

export const SORT_OPTIONS = [
  { value: 'rating_desc', label: 'Highest Rated' },
  { value: 'rating_asc', label: 'Lowest Rated' },
  { value: 'experience_desc', label: 'Most Experienced' },
  { value: 'projects_desc', label: 'Most Projects' },
  { value: 'price_asc', label: 'Lowest Price' },
  { value: 'price_desc', label: 'Highest Price' },
  { value: 'newest', label: 'Newest' },
] as const;

export const LOCATIONS = [
  'Mumbai, Maharashtra',
  'Delhi, Delhi',
  'Bangalore, Karnataka',
  'Hyderabad, Telangana',
  'Chennai, Tamil Nadu',
  'Kolkata, West Bengal',
  'Pune, Maharashtra',
  'Ahmedabad, Gujarat',
  'Jaipur, Rajasthan',
  'Lucknow, Uttar Pradesh',
  'Surat, Gujarat',
  'Chandigarh, Punjab',
] as const;

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal',
] as const;

export const NOTIFICATION_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'project', label: 'Projects' },
  { value: 'quote', label: 'Quotes' },
  { value: 'chat', label: 'Messages' },
  { value: 'verification', label: 'Verification' },
  { value: 'system', label: 'System' },
] as const;

export const SUBSCRIPTION_PLANS = [
  {
    id: 'plan-free', tier: 'free' as SubscriptionPlanTier, name: 'Free', price: 0, period: 'forever',
    description: 'Explore builders and get started with basic features.',
    features: [
      'Browse verified builders',
      'View builder profiles',
      'Basic project tracking',
      'Community support',
    ],
    isPopular: false, ctaText: 'Get Started Free', priceDisplay: 'Free',
  },
  {
    id: 'plan-pro', tier: 'pro' as SubscriptionPlanTier, name: 'Pro', price: 499, period: 'month',
    description: 'Unlock full access to connect with builders and manage your projects.',
    features: [
      'Everything in Free',
      'Contact builders directly',
      'Unlimited quote requests',
      'Advanced AI recommendations',
      'Full project dashboard',
      'Quote comparison tools',
      'Document storage (1GB)',
      'Priority chat support',
    ],
    isPopular: true, ctaText: 'Start Pro Trial', priceDisplay: '₹499/mo',
  },
  {
    id: 'plan-business', tier: 'business' as SubscriptionPlanTier, name: 'Business', price: 999, period: 'month',
    description: 'For property developers and businesses managing multiple projects.',
    features: [
      'Everything in Pro',
      'Multi-project management',
      'Team collaboration (5 seats)',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'Advanced analytics dashboard',
      'SLA guarantee',
      'Document storage (10GB)',
    ],
    isPopular: false, ctaText: 'Contact Sales', priceDisplay: '₹999/mo',
  },
];

export const BREAKPOINTS = {
  sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536,
} as const;

export function formatPrice(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount.toLocaleString('en-IN')}`;
}
