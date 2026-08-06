import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, LayoutGrid, Search, Users, UtensilsCrossed } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { ROUTES } from '../shared/constants';
import { TableCard } from './TableCard';

const FILTERS = ['All', 'Available', 'Occupied', 'Reserved', 'Cleaning'] as const;
type FilterType = (typeof FILTERS)[number];

export const TablePage: React.FC = () => {
  const { tables, assignTableToCustomer, markTableCleaned, orders, currentUser } = usePOS();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const navigate = useNavigate();

  const filteredTables = useMemo(() => {
    return tables.filter((table) => {
      const matchesSearch = table.tableNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'All' || table.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [tables, activeFilter, searchTerm]);

  // Statistics
  const availableCount = tables.filter((t) => t.status === 'Available').length;
  const occupiedCount = tables.filter((t) => t.status === 'Occupied').length;
  const cleaningTables = tables.filter((t) => t.status === 'Cleaning');
  const cookingOrdersCount = orders.filter((o) => o.status === 'Cooking in Process').length;
  const readyOrdersCount = orders.filter((o) => o.status === 'Cooked').length;

  const handleSelectTable = (tableNumber: string, status: string) => {
    if (status === 'Available') {
      assignTableToCustomer(tableNumber);
      navigate(ROUTES.menu);
    } else if (status === 'Occupied') {
      assignTableToCustomer(tableNumber);
      navigate(ROUTES.cart);
    } else if (status === 'Cleaning') {
      markTableCleaned(tableNumber);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <header className="rounded-[28px] border border-slate-800/80 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">
              <LayoutGrid size={14} /> Waiter Table Management
            </div>
            <h1 className="text-3xl font-bold text-white">Customer Reception & Table Map</h1>
            <p className="mt-1 text-sm text-slate-400">
              Logged in as <span className="font-semibold text-amber-400">{currentUser?.name}</span>. Greet customers, find free tables, and take menu orders.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigate(ROUTES.waiterOrders)}
              className="relative inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition"
            >
              <Clock size={18} /> View Active Servings ({readyOrdersCount} Ready)
              {readyOrdersCount > 0 && (
                <span className="flex h-3 w-3 rounded-full bg-rose-500 animate-ping absolute -top-1 -right-1" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cleaning Alert Banner */}
      {cleaningTables.length > 0 && (
        <div className="rounded-2xl border border-sky-500/40 bg-sky-950/40 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 font-bold text-lg">
              🧹
            </span>
            <div>
              <h3 className="text-sm font-bold text-white">
                {cleaningTables.length} Table{cleaningTables.length > 1 ? 's' : ''} Need Cleaning & Sanitizing ({cleaningTables.map((t) => t.tableNumber).join(', ')})
              </h3>
              <p className="text-xs text-slate-400">Sanitize tables after guest checkout to make them available for incoming guests.</p>
            </div>
          </div>
          <button
            onClick={() => cleaningTables.forEach((t) => markTableCleaned(t.tableNumber))}
            className="w-full sm:w-auto rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400 transition whitespace-nowrap"
          >
            ✨ Mark All Cleaned & Available
          </button>
        </div>
      )}

      {/* Live Statistics Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Available Tables</span>
            <span className="rounded-xl bg-emerald-500/10 p-2 text-emerald-400"><CheckCircle2 size={18} /></span>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-white">{availableCount} / {tables.length}</p>
          <p className="text-xs text-emerald-400 mt-1">Ready for seating</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Occupied Tables</span>
            <span className="rounded-xl bg-rose-500/10 p-2 text-rose-400"><Users size={18} /></span>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-white">{occupiedCount}</p>
          <p className="text-xs text-slate-400 mt-1">Dining or ordering</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Kitchen Cooking</span>
            <span className="rounded-xl bg-sky-500/10 p-2 text-sky-400"><UtensilsCrossed size={18} /></span>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-white">{cookingOrdersCount}</p>
          <p className="text-xs text-sky-400 mt-1">In progress by Cook</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Cleaning Needed</span>
            <span className="rounded-xl bg-sky-500/10 p-2 text-sky-400 font-bold text-sm">🧹</span>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-white">{cleaningTables.length}</p>
          <p className="text-xs text-sky-400 mt-1 font-semibold">Needs sanitizing</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-[24px] border border-slate-800/70 bg-slate-900/55 p-4 shadow-sm backdrop-blur space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/70 px-4 py-3">
            <Search size={18} className="text-slate-400" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search table number (e.g. T01, T02)..."
              className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-md'
                      : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {filter} {filter === 'Cleaning' && cleaningTables.length > 0 ? `(${cleaningTables.length})` : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Restaurant Tables Overview
          </h2>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            Tap an available table to assign customer & take menu order <ArrowRight size={14} />
          </span>
        </div>
      </div>

      {/* Tables Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {filteredTables.map((table) => (
          <TableCard
            key={table.id}
            table={table}
            onSelectTable={(tbl) => handleSelectTable(tbl, table.status)}
          />
        ))}
      </div>
    </div>
  );
};
