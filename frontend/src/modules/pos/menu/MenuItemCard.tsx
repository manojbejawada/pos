import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { MenuItem } from '../shared/types';
import { formatCurrency } from '../shared/helpers';

interface Props {
  item: MenuItem;
  addToCart: (item: MenuItem) => void;
}

export const MenuItemCard = ({ item, addToCart }: Props) => {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    if (!item.available) return;
    for (let index = 0; index < quantity; index += 1) {
      addToCart(item);
    }
  };

  return (
    <div className={`group relative overflow-hidden rounded-[24px] border border-slate-800/80 bg-slate-900/80 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-2xl ${item.available ? '' : 'opacity-70'}`}>
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className={`h-44 w-full object-cover transition duration-300 group-hover:scale-[1.03] ${item.available ? '' : 'blur-[2px]'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${item.available ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400' : 'border-rose-500/30 bg-rose-500/15 text-rose-400'}`}>
            {item.available ? 'Available' : 'Out of Stock'}
          </span>
        </div>
        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60">
            <span className="rounded-full border border-white/20 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-slate-100">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{item.name}</h3>
        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm text-slate-400">{item.description}</p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Price</p>
            <div className="mt-1 text-xl font-semibold text-white">{formatCurrency(item.price)}</div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/70 p-1">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200 transition hover:bg-slate-800"
            >
              <Minus size={16} />
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-white">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition hover:bg-slate-700"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-slate-500">Qty: {quantity}</span>
          <button
            type="button"
            disabled={!item.available}
            onClick={handleAdd}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:scale-[1.02] hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none"
            aria-label={`Add ${item.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};
