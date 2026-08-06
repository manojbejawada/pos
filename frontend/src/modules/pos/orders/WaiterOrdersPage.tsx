import React from 'react';
import { ArrowRight, Clock, CreditCard, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { ROUTES } from '../shared/constants';
import { formatCurrency } from '../shared/helpers';

export const WaiterOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus, setSelectedTable, currentUser } = usePOS();
  const navigate = useNavigate();

  const activeOrders = orders.filter((o) => o.status !== 'Paid');
  const readyToServeOrders = orders.filter((o) => o.status === 'Cooked');

  const handleServeOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'Served');
  };

  const handleGoToBilling = (tableNumber: string) => {
    setSelectedTable(tableNumber);
    navigate(ROUTES.billing);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Page Header */}
      <header className="rounded-[28px] border border-amber-500/30 bg-slate-900/80 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">
              <Clock size={14} /> Waiter Order Tracker & Servings
            </div>
            <h1 className="text-3xl font-extrabold text-white">Live Kitchen Order Tracker</h1>
            <p className="mt-1 text-sm text-slate-400">
              Logged in as <span className="font-semibold text-amber-400">{currentUser?.name}</span> • Monitor cook progress in real-time, pick up cooked items, and deliver to customer tables.
            </p>
          </div>
        </div>
      </header>

      {/* Ready for Pickup Banner if any orders are ready */}
      {readyToServeOrders.length > 0 && (
        <div className="rounded-[28px] border border-emerald-500/40 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 p-6 shadow-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-slate-950 font-bold animate-bounce">
              <BellIcon />
            </div>
            <div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Action Required • Kitchen Ready
              </span>
              <h2 className="text-xl font-extrabold text-white">
                {readyToServeOrders.length} Order{readyToServeOrders.length > 1 ? 's' : ''} Cooked & Ready for Pickup!
              </h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {readyToServeOrders.map((ord) => (
              <div
                key={ord.id}
                className="rounded-2xl border border-emerald-500/40 bg-slate-950/80 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-400">Table {ord.tableNumber}</span>
                  <span className="text-[10px] font-bold text-slate-400">{ord.orderNumber}</span>
                </div>
                <p className="text-xs text-slate-300">
                  {ord.items.length} items cooked by Kitchen staff.
                </p>
                <button
                  onClick={() => handleServeOrder(ord.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
                >
                  <Utensils size={16} /> Pick Up & Serve to Customer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">All Active Restaurant Orders</h2>

        {activeOrders.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center text-slate-400">
            No active orders. Create an order from Table Management or Menu.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {activeOrders.map((ord) => {
              const subtotal = ord.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
              const isCooked = ord.status === 'Cooked';
              const isServed = ord.status === 'Served';

              return (
                <div
                  key={ord.id}
                  className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                          {ord.orderNumber}
                        </span>
                        <h3 className="text-2xl font-bold text-white">Table {ord.tableNumber}</h3>
                        <p className="text-xs text-slate-400">Waiter: {ord.waiterName}</p>
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                          isCooked
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400 animate-pulse'
                            : isServed
                            ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-400'
                            : ord.status === 'Cooking in Process'
                            ? 'border-sky-500/40 bg-sky-500/10 text-sky-400'
                            : 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                        }`}
                      >
                        {isCooked ? '🛎️ Ready for Pickup' : ord.status}
                      </span>
                    </div>

                    {/* Stepper Timeline */}
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-3 text-[10px] font-bold">
                      <span className={ord.status === 'Sent to Kitchen' ? 'text-amber-400' : 'text-slate-400'}>
                        1. Sent
                      </span>
                      <span className="text-slate-600">→</span>
                      <span className={ord.status === 'Cooking in Process' ? 'text-sky-400' : 'text-slate-400'}>
                        2. Cooking
                      </span>
                      <span className="text-slate-600">→</span>
                      <span className={ord.status === 'Cooked' ? 'text-emerald-400 font-extrabold' : 'text-slate-400'}>
                        3. Cooked
                      </span>
                      <span className="text-slate-600">→</span>
                      <span className={ord.status === 'Served' ? 'text-indigo-400 font-extrabold' : 'text-slate-400'}>
                        4. Served
                      </span>
                    </div>

                    {/* Items Summary */}
                    <div className="mt-4 space-y-1 text-xs text-slate-300">
                      {ord.items.map((item) => (
                        <div key={item.id} className="flex justify-between py-1 border-b border-slate-800/40">
                          <span>
                            {item.name} x{item.quantity}
                          </span>
                          <span className="text-slate-400 font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    <span className="text-sm font-extrabold text-amber-400">
                      Total: {formatCurrency(subtotal * 1.08)}
                    </span>

                    {isCooked ? (
                      <button
                        onClick={() => handleServeOrder(ord.id)}
                        className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
                      >
                        <Utensils size={14} /> Deliver to Customer
                      </button>
                    ) : isServed ? (
                      <button
                        onClick={() => handleGoToBilling(ord.tableNumber)}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition"
                      >
                        <CreditCard size={14} /> Generate Bill <ArrowRight size={14} />
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Kitchen is preparing...</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const BellIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);
