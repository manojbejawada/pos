import React, { useMemo, useState } from 'react';
import { ArrowRight, Flame, Leaf, Search, ShoppingCart, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { MENU_CATEGORIES, ROUTES } from '../shared/constants';
import { mockMenuItems } from '../shared/mockData';
import type { MenuItem } from '../shared/types';
import { formatCurrency } from '../shared/helpers';

export const MenuPage: React.FC = () => {
  const { selectedTable, setSelectedTable, tables, cart, addToCart, updateCartQuantity, currentUser } = usePOS();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const activeCartItems = cart[selectedTable] || [];
  const cartCount = activeCartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = activeCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredItems = useMemo(() => {
    return mockMenuItems.filter((item) => {
      const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const searchMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [searchTerm, selectedCategory]);

  const getItemQuantityInCart = (itemId: number) => {
    const item = activeCartItems.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header Bar */}
      <header className="rounded-[28px] border border-slate-800/80 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">
                <UtensilsCrossed size={14} /> Waiter Menu Order Station
              </span>

              {/* Selected Table Selector Dropdown */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1 text-xs text-slate-300">
                <span className="text-slate-400">Target Table:</span>
                <select
                  value={selectedTable}
                  onChange={(e) => setSelectedTable(e.target.value)}
                  className="bg-transparent font-extrabold text-amber-400 outline-none cursor-pointer"
                >
                  {tables.map((t) => (
                    <option key={t.id} value={t.tableNumber} className="bg-slate-900 text-white">
                      Table {t.tableNumber} ({t.status})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-white">Menu Selection for Table {selectedTable}</h1>
            <p className="mt-1 text-sm text-slate-400">
              Waiter: <span className="font-semibold text-amber-400">{currentUser?.name}</span> • Select dishes customer requested to build the order cart.
            </p>
          </div>

          <Link
            to={ROUTES.cart}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition"
          >
            <ShoppingCart size={18} />
            <span>View Cart ({cartCount})</span>
            <span className="rounded-full bg-slate-950/20 px-2.5 py-0.5 text-xs text-slate-900 font-extrabold">
              {formatCurrency(cartSubtotal)}
            </span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </header>

      {/* Search & Category Filter Section */}
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Category Sidebar */}
        <aside className="rounded-[24px] border border-slate-800/70 bg-slate-900/60 p-5 shadow-sm backdrop-blur space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Categories</p>
            <h2 className="mt-1 text-lg font-bold text-white">Browse Menu</h2>
          </div>

          <div className="flex flex-col gap-2">
            {['All', ...MENU_CATEGORIES].map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  {cat !== 'All' && (
                    <span className="text-xs opacity-75">
                      {mockMenuItems.filter((i) => i.category === cat).length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Menu Items Grid */}
        <div className="space-y-4">
          {/* Search Input */}
          <div className="rounded-[24px] border border-slate-800/70 bg-slate-900/60 p-4 backdrop-blur">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/70 px-4 py-3">
              <Search size={18} className="text-slate-400" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search menu items by name, description..."
                className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredItems.map((item: MenuItem) => {
              const qtyInCart = getItemQuantityInCart(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-[24px] border border-slate-800 bg-slate-900/80 p-4 shadow-soft transition hover:border-slate-700 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-slate-950">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                      <div className="absolute top-3 right-3 flex gap-1.5">
                        {item.isVeg && (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 backdrop-blur">
                            <Leaf size={12} /> Veg
                          </span>
                        )}
                        {item.isSpicy && (
                          <span className="flex items-center gap-1 rounded-full bg-rose-950/90 border border-rose-500/40 px-2.5 py-0.5 text-[10px] font-bold text-rose-400 backdrop-blur">
                            <Flame size={12} /> Spicy
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-white">{item.name}</h3>
                        <span className="text-base font-extrabold text-amber-400">
                          {formatCurrency(item.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400 line-clamp-2">{item.description}</p>
                    </div>
                  </div>

                  {/* Add to Cart Actions */}
                  <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-medium">
                      ⏱️ ~{item.prepTimeMinutes || 10} mins prep
                    </span>

                    {qtyInCart > 0 ? (
                      <div className="flex items-center gap-2 rounded-full border border-amber-500/40 bg-slate-950 p-1">
                        <button
                          onClick={() => updateCartQuantity(selectedTable, item.id, -1)}
                          className="h-7 w-7 rounded-full bg-slate-800 font-bold text-slate-200 hover:bg-slate-700 transition"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-xs font-bold text-amber-400">
                          {qtyInCart}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(selectedTable, item.id, 1)}
                          className="h-7 w-7 rounded-full bg-amber-500 font-bold text-slate-950 hover:bg-amber-400 transition"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(selectedTable, item)}
                        className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-bold text-white hover:bg-amber-500 hover:text-slate-950 transition"
                      >
                        + Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
