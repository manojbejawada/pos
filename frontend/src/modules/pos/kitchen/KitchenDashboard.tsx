import React, { useState } from 'react';
import { Bell, ChefHat, CheckCircle2, Clock, Flame, UtensilsCrossed } from 'lucide-react';
import { usePOS } from '../shared/POSContext';
import { KitchenOrderCard } from './KitchenOrderCard';

const KITCHEN_FILTERS = ['All', 'Sent to Kitchen', 'Cooking in Process', 'Cooked'] as const;
type KitchenFilterType = (typeof KITCHEN_FILTERS)[number];

export const KitchenDashboard: React.FC = () => {
  const { orders, updateOrderStatus, toggleItemCooked, currentUser } = usePOS();
  const [activeFilter, setActiveFilter] = useState<KitchenFilterType>('All');

  // Filter non-completed orders for kitchen board
  const activeOrders = orders.filter((o) => o.status !== 'Served' && o.status !== 'Paid');

  const filteredOrders = activeOrders.filter((order) => {
    if (activeFilter === 'All') return true;
    return order.status === activeFilter;
  });

  const pendingCount = activeOrders.filter((o) => o.status === 'Sent to Kitchen').length;
  const cookingCount = activeOrders.filter((o) => o.status === 'Cooking in Process').length;
  const cookedCount = activeOrders.filter((o) => o.status === 'Cooked').length;

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Kitchen Display Header */}
      <header className="rounded-[28px] border border-sky-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950/40 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-400">
              <ChefHat size={16} /> Kitchen Display Portal (Cook Login)
            </div>
            <h1 className="text-3xl font-extrabold text-white">Live Kitchen Orders Display</h1>
            <p className="mt-1 text-sm text-slate-400">
              Logged in as Cook: <span className="font-semibold text-sky-400">{currentUser?.name || 'Chef Mario'}</span> • View waiter orders, accept to cook, and update item cooked status.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-300 flex items-center gap-2">
              <Clock size={16} className="text-sky-400" />
              <span>Real-time Waiter Order Sync Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Kitchen Order Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 backdrop-blur flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">New Sent Orders</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{pendingCount}</p>
            <p className="text-xs text-slate-400 mt-1">Needs Cook Acceptance</p>
          </div>
          <div className="rounded-2xl bg-amber-500/20 p-3 text-amber-400">
            <Bell size={24} />
          </div>
        </div>

        <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-5 backdrop-blur flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">Cooking In Process</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{cookingCount}</p>
            <p className="text-xs text-slate-400 mt-1">Items currently on stove</p>
          </div>
          <div className="rounded-2xl bg-sky-500/20 p-3 text-sky-400">
            <Flame size={24} />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 backdrop-blur flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Cooked / Ready</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{cookedCount}</p>
            <p className="text-xs text-slate-400 mt-1">Awaiting Waiter Pickup</p>
          </div>
          <div className="rounded-2xl bg-emerald-500/20 p-3 text-emerald-400">
            <CheckCircle2 size={24} />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="rounded-[24px] border border-slate-800 bg-slate-900/70 p-4 shadow-sm backdrop-blur flex items-center gap-2 overflow-x-auto">
        {KITCHEN_FILTERS.map((filter) => {
          const active = filter === activeFilter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition whitespace-nowrap ${
                active
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'border border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Kitchen Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center space-y-3">
          <UtensilsCrossed size={48} className="mx-auto text-slate-600" />
          <h3 className="text-xl font-bold text-white">No active orders in this queue</h3>
          <p className="text-xs text-slate-400">When waiters send new orders from the cart, they will instantly display here.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredOrders.map((order) => (
            <KitchenOrderCard
              key={order.id}
              order={order}
              onUpdateStatus={(status) => updateOrderStatus(order.id, status)}
              onToggleItemCooked={(itemId) => toggleItemCooked(order.id, itemId)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
