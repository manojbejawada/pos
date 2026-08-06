import React from 'react';
import { ArrowRight, CheckCircle2, RefreshCw, Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import { TABLE_STATUS_COLORS } from '../shared/constants';
import { usePOS } from '../shared/POSContext';
import type { TableItem } from '../shared/types';

interface Props {
  table: TableItem;
  onSelectTable: (tableNumber: string) => void;
}

export const TableCard: React.FC<Props> = ({ table, onSelectTable }) => {
  const { orders, markTableCleaned, markTableCleaning } = usePOS();

  // Find matching active order for this table
  const activeOrder = orders.find(
    (o) => o.tableNumber === table.tableNumber && o.status !== 'Served' && o.status !== 'Paid',
  );

  const statusTone = TABLE_STATUS_COLORS[table.status] || 'bg-slate-500/10 text-slate-300 border-slate-500/30';

  const isCleaning = table.status === 'Cleaning';
  const isAvailable = table.status === 'Available';
  const isOccupied = table.status === 'Occupied';

  const handleCleaningAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCleaning) {
      markTableCleaned(table.tableNumber);
    } else {
      markTableCleaning(table.tableNumber);
    }
  };

  return (
    <div
      onClick={() => onSelectTable(table.tableNumber)}
      className={`group cursor-pointer rounded-[28px] border bg-slate-900/80 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between ${
        isAvailable
          ? 'border-emerald-500/30 hover:border-emerald-400 bg-gradient-to-b from-slate-900/90 to-emerald-950/20'
          : isOccupied
          ? 'border-rose-500/30 hover:border-rose-400 bg-gradient-to-b from-slate-900/90 to-rose-950/20'
          : isCleaning
          ? 'border-sky-500/40 hover:border-sky-400 bg-gradient-to-b from-slate-900/90 to-sky-950/30'
          : 'border-purple-500/30 hover:border-purple-400'
      }`}
    >
      <div>
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              className={`rounded-2xl p-3 text-white shadow-md transition group-hover:scale-105 ${
                isAvailable
                  ? 'bg-emerald-600'
                  : isOccupied
                  ? 'bg-rose-600'
                  : isCleaning
                  ? 'bg-sky-600 animate-pulse'
                  : 'bg-purple-600'
              }`}
            >
              <Users size={20} />
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {table.section || 'Main Dining'}
              </span>
              <h3 className="text-2xl font-extrabold text-white">Table {table.tableNumber}</h3>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${statusTone}`}
            >
              {table.status}
            </span>
          </div>
        </div>

        {/* Capacity & Details */}
        <div className="mt-5 space-y-2 text-sm text-slate-300">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Capacity</span>
            <span className="font-bold text-white">{table.capacity} Guests</span>
          </div>

          {table.assignedWaiter && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Assigned Waiter</span>
              <span className="font-semibold text-amber-400">{table.assignedWaiter}</span>
            </div>
          )}

          {/* Cleaning Notice Banner */}
          {isCleaning && (
            <div className="mt-3 rounded-2xl border border-sky-500/40 bg-sky-500/10 p-3 text-xs text-sky-300 space-y-1">
              <div className="flex items-center gap-2 font-bold">
                <RefreshCw size={14} className="animate-spin text-sky-400" />
                <span>Cleaning & Sanitizing Needed</span>
              </div>
              <p className="text-[11px] text-slate-300">
                Table cleared after guest checkout. Mark clean once ready for next seating.
              </p>
            </div>
          )}

          {/* Active Order Info */}
          {activeOrder && (
            <div className="mt-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {activeOrder.orderNumber}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    activeOrder.status === 'Cooked'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse'
                      : activeOrder.status === 'Cooking in Process'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}
                >
                  {activeOrder.status === 'Cooked' ? '🛎️ Ready to Serve' : activeOrder.status}
                </span>
              </div>
              <div className="text-xs text-slate-300 font-medium">
                {activeOrder.items.length} items ({activeOrder.orderTime})
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2">
        {isCleaning ? (
          <button
            onClick={handleCleaningAction}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-sky-400 shadow-lg shadow-sky-500/20"
          >
            <CheckCircle2 size={16} /> ✨ Mark Cleaned & Make Available
          </button>
        ) : isAvailable ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectTable(table.tableNumber)}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500 group-hover:shadow-lg group-hover:shadow-emerald-600/20"
            >
              <Sparkles size={16} /> Suggest & Take Order
            </button>
            <button
              onClick={handleCleaningAction}
              title="Set to Cleaning"
              className="rounded-2xl border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition"
            >
              🧹
            </button>
          </div>
        ) : isOccupied ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectTable(table.tableNumber)}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <UtensilsCrossed size={16} /> Open Menu / Cart <ArrowRight size={14} />
            </button>
            <button
              onClick={handleCleaningAction}
              title="Mark Needs Cleaning"
              className="rounded-2xl border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition"
            >
              🧹
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelectTable(table.tableNumber)}
              className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-purple-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-purple-500"
            >
              Seat Reserved Guest
            </button>
            <button
              onClick={handleCleaningAction}
              title="Set to Cleaning"
              className="rounded-2xl border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition"
            >
              🧹
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
