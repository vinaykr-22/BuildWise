import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole, SubscriptionPlanTier, SubscriptionStatus } from '@/types';
import api from '@/services/api';

const MOCK_USERS: Record<string, User> = {
  customer: {
    id: 'cust-001',
    email: 'john@example.com',
    name: 'Amit Verma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'customer',
    phone: '+91 98765 43210',
    location: 'Mumbai, Maharashtra',
    createdAt: '2024-01-15',
    isVerified: true,
    subscription: { plan: 'free', status: 'active', autoRenew: false },
  },
  builder: {
    id: 'build-001',
    email: 'sarah@premierbuilds.com',
    name: 'Rajesh Sharma',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'builder',
    phone: '+91 98765 12345',
    location: 'Mumbai, Maharashtra',
    createdAt: '2023-08-20',
    isVerified: true,
  },
  admin: {
    id: 'admin-001',
    email: 'admin@buildwise.com',
    name: 'Arun Mehta',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'admin',
    phone: '+91 98989 00001',
    location: 'Bangalore, Karnataka',
    createdAt: '2023-01-01',
    isVerified: true,
  },
};

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAs: (role: UserRole) => Promise<void>;
  signup: (data: { name: string; email: string; password: string; role: UserRole }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  setSubscription: (plan: SubscriptionPlanTier, status: SubscriptionStatus) => void;
  hasAccess: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await api.post('/auth/login', { email, password });
          set({
            user: response.data.user,
            token: response.data.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          const mockUser = Object.values(MOCK_USERS).find(u => u.email === email);
          if (mockUser) {
            set({
              user: mockUser,
              token: 'mock-token-' + mockUser.role,
              isAuthenticated: true,
              isLoading: false,
            });
            return;
          }
          set({ isLoading: false });
        }
      },

      loginAs: async (role: UserRole) => {
        const user = MOCK_USERS[role];
        set({ isLoading: true });
        try {
          const response = await api.post('/auth/login', { email: user.email, password: 'password123' });
          set({
            user: { ...response.data.user, subscription: user.subscription },
            token: response.data.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          set({
            user,
            token: 'mock-token-' + role,
            isAuthenticated: true,
            isLoading: false,
          });
        }
      },

      signup: async (data) => {
        set({ isLoading: true });
        try {
          const response = await api.post('/auth/register', data);
          set({
            user: response.data.user,
            token: response.data.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch {
          const mockUser: User = {
            id: 'mock-' + Date.now(),
            email: data.email,
            name: data.name,
            role: data.role,
            createdAt: new Date().toISOString(),
            isVerified: false,
            subscription: { plan: 'free', status: 'active', autoRenew: false },
          };
          set({
            user: mockUser,
            token: 'mock-token-' + data.role,
            isAuthenticated: true,
            isLoading: false,
          });
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false, isLoading: false });
      },

      updateProfile: (data) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        }));
      },

      setSubscription: (plan: SubscriptionPlanTier, status: SubscriptionStatus) => {
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                subscription: {
                  plan,
                  status,
                  startDate: status === 'active' ? new Date().toISOString() : state.user.subscription?.startDate,
                  endDate: status === 'active' ? new Date(Date.now() + 30 * 86400000).toISOString() : state.user.subscription?.endDate,
                  autoRenew: true,
                },
              }
            : null,
        }));
      },

      hasAccess: () => {
        const { user } = get();
        if (!user || user.role === 'admin' || user.role === 'builder') return true;
        return user.subscription?.plan !== 'free' && user.subscription?.status === 'active';
      },
    }),
    {
      name: 'buildwise-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
