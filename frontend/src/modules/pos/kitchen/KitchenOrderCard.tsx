import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Flame, Utensils } from 'lucide-react';
import type { KitchenOrder, OrderStatusType } from '../shared/types';

interface Props {
  order: KitchenOrder;
  onUpdateStatus: (status: OrderStatusType) => void;
  onToggleItemCooked: (itemId: number) => void;
}

export const KitchenOrderCard: React.FC<Props> = ({ order, onUpdateStatus, onToggleItemCooked }) => {
  const isPending = order.status === 'Sent to Kitchen';
  const isCooking = order.status === 'Cooking in Process';
  const isCooked = order.status === 'Cooked';

  const statusStyles = {
    'Sent to Kitchen': 'border-amber-500/40 bg-amber-500/10 text-amber-400',
    'Cooking in Process': 'border-sky-500/40 bg-sky-500/10 text-sky-400 animate-pulse',
    Cooked: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
    Served: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-400',
    Paid: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
  };

  return (
    <div
      className={`rounded-[28px] border bg-slate-900/80 p-6 shadow-soft transition duration-200 flex flex-col justify-between space-y-5 ${
        isPending
          ? 'border-amber-500/30 hover:border-amber-500/60 bg-gradient-to-b from-slate-900 to-amber-950/20'
          : isCooking
          ? 'border-sky-500/40 hover:border-sky-500/70 bg-gradient-to-b from-slate-900 to-sky-950/20'
          : isCooked
          ? 'border-emerald-500/40 hover:border-emerald-500/70 bg-gradient-to-b from-slate-900 to-emerald-950/20'
          : 'border-slate-800'
      }`}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              {order.orderNumber}
            </span>
            <h3 className="text-2xl font-extrabold text-white">Table {order.tableNumber}</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Sent by: <span className="font-semibold text-amber-400">{order.waiterName}</span>
            </p>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
              statusStyles[order.status]
            }`}
          >
            {order.status}
          </span>
        </div>

        {/* Time Stamp */}
        <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-slate-500" />
            <span>Received at {order.orderTime}</span>
          </div>
          {order.isAddOn && (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300">
              ⚡ Add-on Order
            </span>
          )}
        </div>

        {/* Kitchen Instruction Notes */}
        {order.kitchenNotes && (
          <div className="mt-3 flex items-start gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Waitstaff Note:</span> {order.kitchenNotes}
            </div>
          </div>
        )}

        {/* Item Checklist */}
        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Dish Checklist (Cook Actions):
          </p>
          {order.items.map((item) => (
            <div
              key={item.id}
              onClick={() => onToggleItemCooked(item.id)}
              className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3 text-xs transition ${
                item.isCooked
                  ? 'border-emerald-500/30 bg-emerald-950/40 text-slate-300 line-through opacity-80'
                  : 'border-slate-800 bg-slate-950/70 text-white hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={!!item.isCooked}
                  onChange={() => {}}
                  className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-500 focus:ring-0 cursor-pointer"
                />
                <div>
                  <span className="font-bold">{item.name}</span>
                  {item.notes && (
                    <span className="block text-[10px] text-amber-300 font-normal italic">
                      Note: {item.notes}
                    </span>
                  )}
                </div>
              </div>
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-bold text-amber-400">
                x{item.quantity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow Action Buttons */}
      <div className="pt-4 border-t border-slate-800/80">
        {isPending ? (
          <button
            onClick={() => onUpdateStatus('Cooking in Process')}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-500 px-4 py-3 text-xs font-extrabold text-slate-950 hover:bg-sky-400 transition shadow-lg shadow-sky-500/20"
          >
            <Flame size={16} /> Accept & Start Cooking
          </button>
        ) : isCooking ? (
          <button
            onClick={() => onUpdateStatus('Cooked')}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
          >
            <CheckCircle2 size={16} /> Mark Order as Cooked & Ready!
          </button>
        ) : isCooked ? (
          <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-400">
            <Utensils size={16} /> Cooked • Waiting for Waiter Pickup 🛎️
          </div>
        ) : (
          <div className="text-center text-xs font-semibold text-slate-400">
            Order Status: {order.status}
          </div>
        )}
      </div>
    </div>
  );
};
