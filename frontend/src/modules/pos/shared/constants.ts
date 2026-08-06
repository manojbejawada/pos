import type { PaymentMethodType, User } from './types';

export const TABLE_STATUS_COLORS: Record<string, string> = {
  Available: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Occupied: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  Reserved: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  Cleaning: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
};

export const ORDER_STATUS_COLORS: Record<string, { badge: string; text: string; bg: string }> = {
  'Sent to Kitchen': {
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    text: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  'Cooking in Process': {
    badge: 'bg-sky-500/15 text-sky-400 border-sky-500/30 animate-pulse',
    text: 'text-sky-400',
    bg: 'bg-sky-500/10',
  },
  Cooked: {
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  Served: {
    badge: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    text: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
  Paid: {
    badge: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    text: 'text-slate-400',
    bg: 'bg-slate-500/10',
  },
};

export const PAYMENT_METHODS: PaymentMethodType[] = ['Cash', 'Card', 'UPI', 'Split Payment'];

export const ROUTES = {
  login: '/login',
  tableManagement: '/tables',
  menu: '/menu',
  cart: '/cart',
  kitchen: '/kitchen',
  waiterOrders: '/orders',
  billing: '/billing',
  payment: '/payment',
  receipt: '/receipt',
};

export const MENU_CATEGORIES = ['Starters', 'Main Course', 'Drinks', 'Desserts'];

export const DEFAULT_RESTAURANT_NAME = 'Aurora Bistro';

export const MOCK_USERS: User[] = [
  { id: 'w1', name: 'Waiter Alex', role: 'waiter', badge: 'Head Waiter', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
  { id: 'w2', name: 'Waiter Sarah', role: 'waiter', badge: 'Floor Staff', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
  { id: 'k1', name: 'Chef Mario', role: 'kitchen', badge: 'Head Chef', avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80' },
  { id: 'k2', name: 'Chef Sam', role: 'kitchen', badge: 'Sous Chef', avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=200&q=80' },
];
