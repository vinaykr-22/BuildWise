import type {
  Builder, Review, Project, Quote, Notification, Lead,
  AIRecommendation, ChatConversation, ChatMessage, AnalyticsData,
  Testimonial, Statistic, BlogPost, TeamMember, FAQItem,
  VerificationRequest, AdminStats, SubscriptionPlan,
} from '@/types';
import { SUBSCRIPTION_PLANS as CONST_SUBSCRIPTION_PLANS } from '@/constants';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [...CONST_SUBSCRIPTION_PLANS];

export const mockBuilders: Builder[] = [
  {
    id: 'b-001', userId: 'u-b-001',
    businessName: 'Sharma Construction Co.',
    ownerName: 'Rajesh Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=400&fit=crop',
    description: 'Sharma Construction Co. has been delivering exceptional residential and commercial projects across Mumbai for over 15 years. Known for quality craftsmanship and timely delivery.',
    shortBio: 'Award-winning construction firm in Mumbai specializing in luxury homes and Vastu-compliant buildings.',
    location: 'Mumbai, Maharashtra', city: 'Mumbai', state: 'Maharashtra',
    experience: 15, rating: 4.9, reviewCount: 127, projectCount: 89,
    specializations: ['Luxury Homes', 'Residential', 'Vastu Compliant'],
    services: [
      { id: 's-001', name: 'Custom Home Building', description: 'Full-service custom home construction', priceRange: '₹25L - ₹5Cr+' },
      { id: 's-002', name: 'Renovation & Remodeling', description: 'Complete home renovation services', priceRange: '₹5L - ₹50L' },
      { id: 's-003', name: 'Vastu Consultation', description: 'Vastu-compliant building design', priceRange: '₹50K - ₹2L' },
    ],
    certifications: [
      { id: 'c-001', name: 'BIS Certified', issuer: 'Bureau of Indian Standards', year: 2019, isVerified: true },
      { id: 'c-002', name: 'Licensed Contractor', issuer: 'Maharashtra PWD', year: 2010, isVerified: true },
    ],
    gallery: [
      { id: 'g-001', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop', caption: 'Luxury Villa — Worli, Mumbai', category: 'Residential' },
      { id: 'g-002', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop', caption: 'Eco-Friendly Home — Pune', category: 'Green Building' },
      { id: 'g-003', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop', caption: 'Smart Home Interior', category: 'Smart Homes' },
      { id: 'g-004', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop', caption: 'Luxury Kitchen Remodel', category: 'Renovation' },
    ],
    isVerified: true, verificationStatus: 'verified', isPremium: true,
    hourlyRate: 2500, minProjectBudget: 2500000, maxProjectBudget: 50000000,
    responseTime: '< 2 hours', completionRate: 98,
    socialLinks: { website: 'https://sharmaconstruction.com', linkedin: '#', instagram: '#' },
    createdAt: '2023-01-15',
  },
  {
    id: 'b-002', userId: 'u-b-002',
    businessName: 'Urban Edge Infra',
    ownerName: 'Arun Kumar',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=400&fit=crop',
    description: 'Urban Edge Infra specializes in contemporary commercial and mixed-use developments in Bangalore. We bring modern architecture to life with precision engineering.',
    shortBio: 'Modern commercial construction with focus on innovation and sustainability.',
    location: 'Bangalore, Karnataka', city: 'Bangalore', state: 'Karnataka',
    experience: 12, rating: 4.8, reviewCount: 94, projectCount: 65,
    specializations: ['Commercial', 'Modular Construction', 'Smart Homes'],
    services: [
      { id: 's-004', name: 'Commercial Construction', description: 'Office buildings and retail spaces', priceRange: '₹50L - ₹10Cr+' },
      { id: 's-005', name: 'Mixed-Use Development', description: 'Combined residential and commercial', priceRange: '₹1Cr - ₹20Cr+' },
    ],
    certifications: [
      { id: 'c-003', name: 'IGBC Certified', issuer: 'Indian Green Building Council', year: 2020, isVerified: true },
    ],
    gallery: [
      { id: 'g-005', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop', caption: 'Tech Park — Whitefield, Bangalore', category: 'Commercial' },
      { id: 'g-006', url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=600&h=400&fit=crop', caption: 'Mixed-Use Tower — Electronic City', category: 'Commercial' },
    ],
    isVerified: true, verificationStatus: 'verified', isPremium: true,
    hourlyRate: 3000, minProjectBudget: 5000000, maxProjectBudget: 200000000,
    responseTime: '< 4 hours', completionRate: 96,
    createdAt: '2023-03-20',
  },
  {
    id: 'b-003', userId: 'u-b-003',
    businessName: 'Heritage Restorations India',
    ownerName: 'Priya Patel',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&h=400&fit=crop',
    description: 'Heritage Restorations India brings historic havelis and heritage buildings back to life while preserving their original character. Expert craftspeople combining traditional techniques with modern standards.',
    shortBio: 'Expert heritage restoration and renovation preserving India\'s architectural legacy.',
    location: 'Jaipur, Rajasthan', city: 'Jaipur', state: 'Rajasthan',
    experience: 20, rating: 4.7, reviewCount: 156, projectCount: 112,
    specializations: ['Historic Restoration', 'Renovation', 'Residential'],
    services: [
      { id: 's-006', name: 'Heritage Restoration', description: 'Period-accurate haveli/palace restoration', priceRange: '₹10L - ₹5Cr+' },
      { id: 's-007', name: 'Interior Renovation', description: 'Complete interior transformations', priceRange: '₹3L - ₹30L' },
    ],
    certifications: [
      { id: 'c-004', name: 'INTACH Member', issuer: 'Indian National Trust for Art and Cultural Heritage', year: 2015, isVerified: true },
    ],
    gallery: [
      { id: 'g-007', url: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&h=400&fit=crop', caption: 'Heritage Haveli Restoration — Jaipur', category: 'Restoration' },
    ],
    isVerified: true, verificationStatus: 'verified', isPremium: false,
    hourlyRate: 2000, minProjectBudget: 1000000, maxProjectBudget: 50000000,
    responseTime: '< 6 hours', completionRate: 99,
    createdAt: '2022-11-10',
  },
  {
    id: 'b-004', userId: 'u-b-004',
    businessName: 'SkyLine Developers',
    ownerName: 'Vikram Reddy',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&h=400&fit=crop',
    description: 'SkyLine Developers builds the future of urban living in Hyderabad with cutting-edge residential towers and premium commercial spaces.',
    shortBio: 'Forward-thinking development company creating iconic urban spaces in Hyderabad.',
    location: 'Hyderabad, Telangana', city: 'Hyderabad', state: 'Telangana',
    experience: 18, rating: 4.6, reviewCount: 83, projectCount: 45,
    specializations: ['Commercial', 'Residential', 'Luxury Homes'],
    services: [
      { id: 's-008', name: 'High-Rise Construction', description: 'Luxury residential towers', priceRange: '₹2Cr - ₹50Cr+' },
      { id: 's-009', name: 'Penthouse Finishing', description: 'Premium penthouse interiors', priceRange: '₹50L - ₹5Cr' },
    ],
    certifications: [
      { id: 'c-005', name: 'ISO 9001 Certified', issuer: 'ISO', year: 2021, isVerified: true },
    ],
    gallery: [
      { id: 'g-008', url: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&h=400&fit=crop', caption: 'Lakefront Towers — HITEC City', category: 'Commercial' },
    ],
    isVerified: true, verificationStatus: 'verified', isPremium: true,
    hourlyRate: 3500, minProjectBudget: 50000000, maxProjectBudget: 500000000,
    responseTime: '< 8 hours', completionRate: 95,
    createdAt: '2023-06-01',
  },
  {
    id: 'b-005', userId: 'u-b-005',
    businessName: 'GreenBuild Solutions',
    ownerName: 'Ananya Gupta',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=400&fit=crop',
    description: 'GreenBuild Solutions is a pioneer in sustainable construction in Pune, building net-zero homes and eco-friendly commercial spaces.',
    shortBio: 'Pioneering net-zero and sustainable construction for a greener India.',
    location: 'Pune, Maharashtra', city: 'Pune', state: 'Maharashtra',
    experience: 10, rating: 4.8, reviewCount: 72, projectCount: 48,
    specializations: ['Green Building', 'Sustainable Building', 'Residential'],
    services: [
      { id: 's-010', name: 'Net-Zero Homes', description: 'Energy-neutral residential construction', priceRange: '₹30L - ₹2Cr' },
      { id: 's-011', name: 'Solar Integration', description: 'Integrated solar and energy systems', priceRange: '₹2L - ₹10L' },
    ],
    certifications: [
      { id: 'c-006', name: 'GRIHA Certified', issuer: 'GRIHA Council', year: 2020, isVerified: true },
      { id: 'c-007', name: 'IGBC AP', issuer: 'Indian Green Building Council', year: 2018, isVerified: true },
    ],
    gallery: [
      { id: 'g-009', url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop', caption: 'Net-Zero Home — Baner, Pune', category: 'Green Building' },
    ],
    isVerified: true, verificationStatus: 'verified', isPremium: false,
    hourlyRate: 2200, minProjectBudget: 1500000, maxProjectBudget: 20000000,
    responseTime: '< 3 hours', completionRate: 97,
    createdAt: '2023-09-15',
  },
  {
    id: 'b-006', userId: 'u-b-006',
    businessName: 'Apex Interiors Studio',
    ownerName: 'Karan Mehta',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=400&fit=crop',
    description: 'Apex Interiors Studio transforms spaces with bespoke interior design and renovation services across Delhi NCR.',
    shortBio: 'Bespoke interior design and premium renovation services in Delhi NCR.',
    location: 'Delhi, Delhi', city: 'Delhi', state: 'Delhi',
    experience: 8, rating: 4.5, reviewCount: 64, projectCount: 92,
    specializations: ['Renovation', 'Residential', 'Luxury Homes'],
    services: [
      { id: 's-012', name: 'Interior Design', description: 'Full interior design services', priceRange: '₹2L - ₹25L' },
      { id: 's-013', name: 'Kitchen & Bath Remodel', description: 'Premium kitchen and bathroom renovation', priceRange: '₹3L - ₹20L' },
    ],
    certifications: [],
    gallery: [
      { id: 'g-010', url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=400&fit=crop', caption: 'Modern Living Room — Gurgaon', category: 'Interior' },
    ],
    isVerified: false, verificationStatus: 'pending', isPremium: false,
    hourlyRate: 1500, minProjectBudget: 1000000, maxProjectBudget: 5000000,
    responseTime: '< 12 hours', completionRate: 92,
    createdAt: '2024-01-20',
  },
];

export const mockReviews: Review[] = [
  {
    id: 'r-001', builderId: 'b-001', customerId: 'cust-001', customerName: 'Amit Verma',
    customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    projectTitle: 'Modern Villa Construction', rating: 5, title: 'Exceptional craftsmanship and communication',
    comment: 'Rajesh and his team at Sharma Construction delivered our dream home on time and within budget. The attention to Vastu principles was incredible.',
    isVerified: true, helpful: 24, createdAt: '2024-06-15',
  },
  {
    id: 'r-002', builderId: 'b-001', customerId: 'cust-002', customerName: 'Neha Singh',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
    projectTitle: 'Kitchen Renovation', rating: 5, title: 'Transformed our kitchen beautifully',
    comment: 'The renovation exceeded our expectations. The team was professional, clean, and finished ahead of schedule!',
    isVerified: true, helpful: 18, createdAt: '2024-05-20',
  },
  {
    id: 'r-003', builderId: 'b-002', customerId: 'cust-003', customerName: 'Ravi Shankar',
    customerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face',
    projectTitle: 'Office Complex - Whitefield', rating: 4, title: 'Great quality, minor delays',
    comment: 'The final result is stunning. Some minor timeline delays due to material sourcing, but the quality of work was top-notch.',
    isVerified: true, helpful: 12, createdAt: '2024-04-10',
  },
  {
    id: 'r-004', builderId: 'b-003', customerId: 'cust-004', customerName: 'Deepika Joshi',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face',
    projectTitle: 'Heritage Haveli Restoration', rating: 5, title: 'Masters of their craft',
    comment: 'Heritage Restorations brought our 120-year-old haveli back to its original glory. Their knowledge of traditional Rajasthani architecture is unmatched.',
    isVerified: true, helpful: 31, createdAt: '2024-03-25',
  },
];

export const mockProjects: Project[] = [
  {
    id: 'p-001', title: 'Modern Villa Construction', description: 'A 3,500 sq ft modern villa with open floor plan, smart home integration, and Vastu-compliant design.',
    customerId: 'cust-001', customerName: 'Amit Verma', builderId: 'b-001', builderName: 'Sharma Construction Co.',
    status: 'in_progress', budget: 35000000, spent: 21000000, startDate: '2024-03-01', estimatedEndDate: '2024-12-15',
    location: 'Mumbai, Maharashtra', type: 'Custom Build', progress: 62,
    milestones: [
      { id: 'm-001', title: 'Foundation', description: 'Concrete foundation and footings', status: 'completed', dueDate: '2024-04-01', completedDate: '2024-03-28', payment: 3500000, order: 1 },
      { id: 'm-002', title: 'Framing', description: 'Structural framing and roof', status: 'completed', dueDate: '2024-06-01', completedDate: '2024-05-25', payment: 7000000, order: 2 },
      { id: 'm-003', title: 'Electrical & Plumbing', description: 'Rough-in electrical, plumbing, HVAC', status: 'completed', dueDate: '2024-07-15', completedDate: '2024-07-10', payment: 5000000, order: 3 },
      { id: 'm-004', title: 'Interior Finishing', description: 'Drywall, paint, flooring, cabinets', status: 'in_progress', dueDate: '2024-10-01', payment: 6000000, order: 4 },
      { id: 'm-005', title: 'Final Inspection', description: 'Landscaping, cleanup, final walkthrough', status: 'pending', dueDate: '2024-12-15', payment: 4500000, order: 5 },
    ],
    documents: [
      { id: 'd-001', name: 'Building Permit.pdf', type: 'pdf', url: '#', size: 2400000, uploadedAt: '2024-02-20', uploadedBy: 'Sharma Construction Co.' },
      { id: 'd-002', name: 'Floor Plans.pdf', type: 'pdf', url: '#', size: 5600000, uploadedAt: '2024-02-15', uploadedBy: 'Amit Verma' },
    ],
    gallery: [
      { id: 'pg-001', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop', caption: 'Foundation Complete' },
      { id: 'pg-002', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop', caption: 'Framing Progress' },
    ],
    updates: [
      { id: 'u-001', message: 'Interior drywall installation is 80% complete. On track for the October milestone.', createdAt: '2024-08-15', createdBy: 'Sharma Construction Co.' },
      { id: 'u-002', message: 'Kitchen cabinets have been delivered and installation begins next week.', createdAt: '2024-08-10', createdBy: 'Sharma Construction Co.' },
    ],
    createdAt: '2024-02-15',
  },
  {
    id: 'p-002', title: 'Office Renovation - Whitefield', description: 'Complete renovation of a 2,000 sq ft office space with modern open plan design.',
    customerId: 'cust-002', customerName: 'Ravi Shankar', builderId: 'b-002', builderName: 'Urban Edge Infra',
    status: 'planning', budget: 7500000, spent: 0, startDate: '2024-10-01', estimatedEndDate: '2025-01-15',
    location: 'Bangalore, Karnataka', type: 'Renovation', progress: 5,
    milestones: [
      { id: 'm-006', title: 'Design Approval', description: 'Finalize office layout and design', status: 'in_progress', dueDate: '2024-10-15', payment: 800000, order: 1 },
      { id: 'm-007', title: 'Demolition', description: 'Remove existing fixtures', status: 'pending', dueDate: '2024-11-01', payment: 1200000, order: 2 },
    ],
    documents: [], gallery: [], updates: [], createdAt: '2024-09-01',
  },
];

export const mockQuotes: Quote[] = [
  {
    id: 'q-001', projectTitle: 'Kitchen Remodel', projectDescription: 'Complete kitchen renovation with new cabinets, countertops, appliances, and flooring.',
    projectType: 'Kitchen Remodel', customerId: 'cust-001', customerName: 'Amit Verma',
    builderId: 'b-001', builderName: 'Sharma Construction Co.',
    builderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    builderRating: 4.9, price: 450000, timeline: '8-10 weeks', estimatedDays: 63,
    materials: 'Quartz countertops, custom plywood cabinets, vitrified flooring', warranty: '5-year workmanship',
    status: 'pending', aiScore: 95, createdAt: '2024-08-01', expiresAt: '2024-09-01',
  },
  {
    id: 'q-002', projectTitle: 'Kitchen Remodel', projectDescription: 'Complete kitchen renovation with new cabinets, countertops, appliances, and flooring.',
    projectType: 'Kitchen Remodel', customerId: 'cust-001', customerName: 'Amit Verma',
    builderId: 'b-002', builderName: 'Urban Edge Infra',
    builderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    builderRating: 4.8, price: 520000, timeline: '6-8 weeks', estimatedDays: 49,
    materials: 'Granite countertops, modular kitchen, tile flooring', warranty: '3-year workmanship',
    status: 'pending', aiScore: 82, createdAt: '2024-08-03', expiresAt: '2024-09-03',
  },
  {
    id: 'q-003', projectTitle: 'Kitchen Remodel', projectDescription: 'Complete kitchen renovation with new cabinets, countertops, appliances, and flooring.',
    projectType: 'Kitchen Remodel', customerId: 'cust-001', customerName: 'Amit Verma',
    builderId: 'b-006', builderName: 'Apex Interiors Studio',
    builderAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face',
    builderRating: 4.5, price: 380000, timeline: '10-12 weeks', estimatedDays: 77,
    materials: 'Laminate countertops, stock cabinets, vinyl flooring', warranty: '2-year workmanship',
    status: 'pending', aiScore: 68, createdAt: '2024-08-05', expiresAt: '2024-09-05',
  },
  {
    id: 'q-004', projectTitle: 'Bathroom Renovation', projectDescription: 'Master bathroom renovation with walk-in shower and double vanity.',
    projectType: 'Bathroom Remodel', customerId: 'cust-001', customerName: 'Amit Verma',
    builderId: 'b-001', builderName: 'Sharma Construction Co.',
    builderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    builderRating: 4.9, price: 280000, timeline: '4-6 weeks', estimatedDays: 35,
    materials: 'Marble tile, frameless glass, custom vanity', warranty: '5-year workmanship',
    status: 'accepted', aiScore: 97, createdAt: '2024-07-15', expiresAt: '2024-08-15',
  },
];

export const mockNotifications: Notification[] = [
  { id: 'n-001', userId: 'cust-001', title: 'New Quote Received', message: 'Sharma Construction Co. sent you a quote for Kitchen Remodel.', category: 'quote', isRead: false, actionUrl: '/quotes', createdAt: '2024-08-15T10:30:00Z' },
  { id: 'n-002', userId: 'cust-001', title: 'Project Update', message: 'Interior drywall installation is 80% complete on your Modern Villa project.', category: 'project', isRead: false, actionUrl: '/projects/p-001', createdAt: '2024-08-15T09:15:00Z' },
  { id: 'n-003', userId: 'cust-001', title: 'New Message', message: 'Rajesh Sharma from Sharma Construction Co. sent you a message.', category: 'chat', isRead: true, actionUrl: '/chat', createdAt: '2024-08-14T16:45:00Z' },
  { id: 'n-004', userId: 'cust-001', title: 'AI Recommendation', message: 'We found 3 new builders matching your project requirements.', category: 'system', isRead: true, actionUrl: '/recommendations', createdAt: '2024-08-14T08:00:00Z' },
  { id: 'n-005', userId: 'cust-001', title: 'Quote Expiring Soon', message: 'Your quote from Urban Edge Infra expires in 3 days.', category: 'quote', isRead: false, actionUrl: '/quotes', createdAt: '2024-08-13T11:00:00Z' },
  { id: 'n-006', userId: 'cust-001', title: 'Subscription Expiring', message: 'Your Pro plan subscription expires in 7 days. Renew to continue accessing builder contacts.', category: 'system', isRead: false, actionUrl: '/subscription', createdAt: '2024-08-16T09:00:00Z' },
];

export const mockRecommendations: AIRecommendation[] = [
  {
    id: 'rec-001', builder: mockBuilders[0], matchScore: 95,
    reason: 'Top match based on specialization in luxury residential in Mumbai, excellent track record, and Vastu expertise. Strong alignment with your premium home requirements.',
    estimatedBudget: { min: 2500000, max: 5000000 }, estimatedTimeline: '10-14 months',
    riskLevel: 'low', strengths: ['15 years experience', 'BIS certified', '98% completion rate', '4.9 rating'],
    considerations: ['Premium pricing', 'High demand — book early'],
  },
  {
    id: 'rec-002', builder: mockBuilders[4], matchScore: 88,
    reason: 'Excellent match for green building requirements in Pune. GRIHA certified builder with strong sustainability focus and competitive pricing.',
    estimatedBudget: { min: 3000000, max: 4500000 }, estimatedTimeline: '12-16 months',
    riskLevel: 'low', strengths: ['GRIHA certified', 'Net-zero specialist', 'Competitive pricing'],
    considerations: ['Less experience with large-scale projects', 'Pune-based (travel costs apply for other cities)'],
  },
  {
    id: 'rec-003', builder: mockBuilders[1], matchScore: 76,
    reason: 'Strong commercial background with modular construction expertise in Bangalore. Good option for innovative building approaches.',
    estimatedBudget: { min: 5000000, max: 8000000 }, estimatedTimeline: '8-12 months',
    riskLevel: 'medium', strengths: ['Modular construction expertise', 'Fast timelines', 'IGBC certified'],
    considerations: ['Primarily commercial focus', 'Higher budget range', 'Limited residential portfolio'],
  },
];

export const mockConversations: ChatConversation[] = [
  {
    id: 'conv-001',
    participants: [
      { id: 'cust-001', name: 'Amit Verma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', role: 'customer', isOnline: true },
      { id: 'u-b-001', name: 'Rajesh Sharma', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', role: 'builder', isOnline: true },
    ],
    lastMessage: { id: 'msg-005', conversationId: 'conv-001', senderId: 'u-b-001', senderName: 'Rajesh Sharma', content: 'The kitchen cabinets have been delivered! Installation starts Monday.', type: 'text', isRead: false, createdAt: '2024-08-15T14:30:00Z' },
    unreadCount: 2, updatedAt: '2024-08-15T14:30:00Z',
  },
  {
    id: 'conv-002',
    participants: [
      { id: 'cust-001', name: 'Amit Verma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', role: 'customer', isOnline: true },
      { id: 'u-b-002', name: 'Arun Kumar', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', role: 'builder', isOnline: false },
    ],
    lastMessage: { id: 'msg-010', conversationId: 'conv-002', senderId: 'cust-001', senderName: 'Amit Verma', content: 'Can you send over the revised floor plan?', type: 'text', isRead: true, createdAt: '2024-08-14T11:20:00Z' },
    unreadCount: 0, updatedAt: '2024-08-14T11:20:00Z',
  },
];

export const mockMessages: ChatMessage[] = [
  { id: 'msg-001', conversationId: 'conv-001', senderId: 'cust-001', senderName: 'Amit Verma', content: 'Hi Rajesh! How\'s the villa project coming along?', type: 'text', isRead: true, createdAt: '2024-08-15T09:00:00Z' },
  { id: 'msg-002', conversationId: 'conv-001', senderId: 'u-b-001', senderName: 'Rajesh Sharma', content: 'Hi Amit! Great news — we\'re ahead of schedule. Drywall is 80% done.', type: 'text', isRead: true, createdAt: '2024-08-15T09:15:00Z' },
  { id: 'msg-003', conversationId: 'conv-001', senderId: 'cust-001', senderName: 'Amit Verma', content: 'That\'s amazing! When can I visit the site?', type: 'text', isRead: true, createdAt: '2024-08-15T09:30:00Z' },
  { id: 'msg-004', conversationId: 'conv-001', senderId: 'u-b-001', senderName: 'Rajesh Sharma', content: 'You\'re welcome to visit anytime! I\'d suggest Thursday afternoon.', type: 'text', isRead: true, createdAt: '2024-08-15T10:00:00Z' },
  { id: 'msg-005', conversationId: 'conv-001', senderId: 'u-b-001', senderName: 'Rajesh Sharma', content: 'The kitchen cabinets have been delivered! Installation starts Monday.', type: 'text', isRead: false, createdAt: '2024-08-15T14:30:00Z' },
];

export const mockLeads: Lead[] = [
  { id: 'l-001', customerName: 'Suresh Patel', customerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face', customerEmail: 'suresh@example.com', customerPhone: '+91 98765 43210', projectType: 'Custom Build', projectDescription: 'Looking to build a 4-bedroom modern home with smart home features in Whitefield, Bangalore.', budget: { min: 5000000, max: 8000000 }, location: 'Bangalore, Karnataka', timeline: '12-18 months', status: 'new', priority: 'high', source: 'AI Recommendation', createdAt: '2024-08-15T08:00:00Z' },
  { id: 'l-002', customerName: 'Meera Iyer', customerEmail: 'meera@example.com', projectType: 'Renovation', projectDescription: 'Full home renovation of a 1980s independent house in Pune.', budget: { min: 1500000, max: 2500000 }, location: 'Pune, Maharashtra', timeline: '4-6 months', status: 'contacted', priority: 'medium', source: 'Direct Search', createdAt: '2024-08-13T14:00:00Z' },
  { id: 'l-003', customerName: 'Rohit Agarwal', customerEmail: 'rohit@example.com', projectType: 'Kitchen Remodel', projectDescription: 'Modern modular kitchen with island and high-end appliances in Gurgaon.', budget: { min: 500000, max: 800000 }, location: 'Gurgaon, Haryana', timeline: '2-3 months', status: 'quoted', priority: 'high', source: 'Referral', createdAt: '2024-08-10T10:00:00Z' },
];

export const mockAnalytics: AnalyticsData = {
  monthlyLeads: [
    { name: 'Jan', value: 6 }, { name: 'Feb', value: 9 }, { name: 'Mar', value: 8 },
    { name: 'Apr', value: 12 }, { name: 'May', value: 15 }, { name: 'Jun', value: 14 },
    { name: 'Jul', value: 18 }, { name: 'Aug', value: 20 },
  ],
  profileViews: [
    { name: 'Jan', value: 280 }, { name: 'Feb', value: 340 }, { name: 'Mar', value: 310 },
    { name: 'Apr', value: 420 }, { name: 'May', value: 510 }, { name: 'Jun', value: 480 },
    { name: 'Jul', value: 580 }, { name: 'Aug', value: 650 },
  ],
  quoteAcceptance: [
    { name: 'Jan', value: 60 }, { name: 'Feb', value: 68 }, { name: 'Mar', value: 65 },
    { name: 'Apr', value: 72 }, { name: 'May', value: 78 }, { name: 'Jun', value: 75 },
    { name: 'Jul', value: 80 }, { name: 'Aug', value: 82 },
  ],
  revenue: [
    { name: 'Jan', value: 350000 }, { name: 'Feb', value: 480000 }, { name: 'Mar', value: 420000 },
    { name: 'Apr', value: 600000 }, { name: 'May', value: 720000 }, { name: 'Jun', value: 680000 },
    { name: 'Jul', value: 850000 }, { name: 'Aug', value: 950000 },
  ],
  ratings: [
    { name: 'Jan', value: 4.7 }, { name: 'Feb', value: 4.8 }, { name: 'Mar', value: 4.7 },
    { name: 'Apr', value: 4.9 }, { name: 'May', value: 4.8 }, { name: 'Jun', value: 4.9 },
    { name: 'Jul', value: 4.9 }, { name: 'Aug', value: 4.9 },
  ],
  customerSatisfaction: [
    { name: 'Jan', value: 86 }, { name: 'Feb', value: 90 }, { name: 'Mar', value: 88 },
    { name: 'Apr', value: 92 }, { name: 'May', value: 94 }, { name: 'Jun', value: 93 },
    { name: 'Jul', value: 95 }, { name: 'Aug', value: 96 },
  ],
};

export const mockTestimonials: Testimonial[] = [
  { id: 't-001', name: 'Amit Verma', role: 'Homeowner, Mumbai', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', content: 'BuildWise made finding the right builder incredibly easy. The AI recommendations were spot-on, and we saved ₹8L by comparing quotes.', rating: 5, location: 'Mumbai, Maharashtra' },
  { id: 't-002', name: 'Neha Singh', role: 'Property Developer, Bangalore', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face', content: 'As a developer, I need reliable builders fast. BuildWise\'s verification system gives me confidence in every builder I hire.', rating: 5, location: 'Bangalore, Karnataka' },
  { id: 't-003', name: 'Ravi Shankar', role: 'Business Owner, Delhi', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', content: 'The project tracking dashboard is a game-changer. I can see real-time progress on my office renovation from my phone.', rating: 4, location: 'Delhi, Delhi' },
];

export const mockStatistics: Statistic[] = [
  { label: 'Verified Builders', value: '2,500+', change: 15, changeLabel: 'vs last month' },
  { label: 'Projects Completed', value: '12,000+', change: 22, changeLabel: 'this year' },
  { label: 'Customer Satisfaction', value: '97%', change: 3, changeLabel: 'improvement' },
  { label: 'Cost Savings', value: '₹42Cr+', change: 18, changeLabel: 'saved this quarter' },
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: 'blog-001', title: '10 Questions to Ask Before Hiring a Builder in India', excerpt: 'Make sure you\'re asking the right questions before committing to a construction project.',
    content: '', coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    author: { name: 'Rajesh Sharma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face' },
    category: 'Tips & Guides', tags: ['builders', 'hiring', 'construction'], readTime: 5, publishedAt: '2024-08-10',
  },
  {
    id: 'blog-002', title: 'The Future of Sustainable Construction in India', excerpt: 'How green building practices are reshaping the Indian construction industry.',
    content: '', coverImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop',
    author: { name: 'Ananya Gupta', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face' },
    category: 'Industry Trends', tags: ['sustainability', 'green building', 'India'], readTime: 8, publishedAt: '2024-08-05',
  },
  {
    id: 'blog-003', title: 'How AI is Transforming Construction in India', excerpt: 'Artificial intelligence is making construction projects faster, safer, and more cost-effective across Indian cities.',
    content: '', coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
    author: { name: 'Arun Kumar', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face' },
    category: 'Technology', tags: ['AI', 'technology', 'project management'], readTime: 6, publishedAt: '2024-07-28',
  },
];

export const mockTeamMembers: TeamMember[] = [
  { id: 'tm-001', name: 'Arun Mehta', role: 'CEO & Founder', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face', bio: 'Former construction project manager with 15 years of experience in the Indian real estate sector. Founded BuildWise to solve the trust gap in construction hiring.', socialLinks: { linkedin: '#', twitter: '#' } },
  { id: 'tm-002', name: 'Priya Sharma', role: 'CTO', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face', bio: 'AI/ML engineer with experience at top Indian tech firms. Leads the AI recommendation engine development.', socialLinks: { linkedin: '#' } },
  { id: 'tm-003', name: 'Vikram Joshi', role: 'Head of Operations', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face', bio: 'Operations specialist with expertise in marketplace platforms across India. Previously scaled operations at UrbanClap and NoBroker.', socialLinks: { linkedin: '#' } },
  { id: 'tm-004', name: 'Ananya Reddy', role: 'Head of Design', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face', bio: 'Award-winning UX designer who believes great design makes complex processes feel simple. Previously at Swiggy and Razorpay.', socialLinks: { linkedin: '#' } },
];

export const mockFAQs: FAQItem[] = [
  { id: 'faq-001', question: 'How does BuildWise verify builders?', answer: 'Our verification process includes license validation (PWD/BIS), insurance verification, portfolio review, reference checks, and background screening. Only builders who pass all checks receive our Verified badge.', category: 'General' },
  { id: 'faq-002', question: 'Is BuildWise free for homeowners?', answer: 'Yes! Homeowners can create an account and browse builders for free. To contact builders and request quotes, you\'ll need a Pro subscription at just ₹499/month.', category: 'Pricing' },
  { id: 'faq-003', question: 'How does the AI recommendation work?', answer: 'Our AI analyzes your project requirements, budget, location, and preferences to match you with the most suitable builders. It considers builder expertise, past performance, customer ratings, and availability.', category: 'Features' },
  { id: 'faq-004', question: 'Can I compare quotes from different builders?', answer: 'Absolutely! With a Pro subscription, you can compare prices, timelines, materials, warranties, and AI match scores side by side to make an informed decision.', category: 'Features' },
  { id: 'faq-005', question: 'How do I track my project progress?', answer: 'Once you hire a builder, you\'ll get access to a real-time project dashboard with milestones, progress updates, photo galleries, and document management — all in one place.', category: 'Features' },
  { id: 'faq-006', question: 'What if I have a dispute with a builder?', answer: 'BuildWise provides mediation support for all platform-matched projects. Contact our support team, and we\'ll work with both parties to resolve any issues fairly.', category: 'Support' },
];

export const mockAdminStats: AdminStats = {
  totalUsers: 28500, totalBuilders: 3200, pendingVerifications: 31,
  totalRevenue: 8500000, totalProjects: 15800, activeProjects: 4800, totalReports: 18,
  userGrowth: [
    { name: 'Jan', value: 18000 }, { name: 'Feb', value: 19500 }, { name: 'Mar', value: 20500 },
    { name: 'Apr', value: 22000 }, { name: 'May', value: 23800 }, { name: 'Jun', value: 25500 },
    { name: 'Jul', value: 27000 }, { name: 'Aug', value: 28500 },
  ],
  revenueGrowth: [
    { name: 'Jan', value: 350000 }, { name: 'Feb', value: 420000 }, { name: 'Mar', value: 480000 },
    { name: 'Apr', value: 550000 }, { name: 'May', value: 620000 }, { name: 'Jun', value: 700000 },
    { name: 'Jul', value: 780000 }, { name: 'Aug', value: 850000 },
  ],
};

export const mockVerificationRequests: VerificationRequest[] = [
  {
    id: 'vr-001', builderId: 'b-006', builderName: 'Karan Mehta', builderAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face',
    businessName: 'Apex Interiors Studio', status: 'pending', submittedAt: '2024-08-12T10:00:00Z',
    documents: [
      { id: 'vd-001', name: 'GST Registration.pdf', type: 'license', url: '#', status: 'pending' },
      { id: 'vd-002', name: 'Contractor License.pdf', type: 'license', url: '#', status: 'pending' },
      { id: 'vd-003', name: 'Portfolio.pdf', type: 'portfolio', url: '#', status: 'approved' },
    ],
  },
  {
    id: 'vr-002', builderId: 'b-new-001', builderName: 'Sunil Verma', builderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face',
    businessName: 'Verma Construction', status: 'under_review', submittedAt: '2024-08-10T14:00:00Z',
    documents: [
      { id: 'vd-004', name: 'MSME Registration.pdf', type: 'license', url: '#', status: 'approved' },
      { id: 'vd-005', name: 'Liability Insurance.pdf', type: 'insurance', url: '#', status: 'pending' },
    ],
  },
];
