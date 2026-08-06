import React from 'react';
import { ArrowRight, CreditCard, Receipt, UtensilsCrossed } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { ROUTES } from '../shared/constants';
import { formatCurrency } from '../shared/helpers';

export const BillPage: React.FC = () => {
  const { selectedTable, orders, currentUser } = usePOS();
  const navigate = useNavigate();

  // Find all active/unpaid orders for selected table (includes add-on orders)
  const activeUnpaidOrders = orders.filter(
    (o) => o.tableNumber === selectedTable && o.status !== 'Paid',
  );

  const cartItems = activeUnpaidOrders.flatMap((o) => o.items);
  const orderNumbersList = activeUnpaidOrders.map((o) => o.orderNumber).join(', ');

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const discount = 0;
  const grandTotal = subtotal + tax - discount;

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <header className="rounded-[28px] border border-slate-800/80 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-400">
              <Receipt size={14} /> Guest Checkout & Billing
            </div>
            <h1 className="text-3xl font-extrabold text-white">Billing • Table {selectedTable}</h1>
            <p className="mt-1 text-sm text-slate-400">
              Assigned Waiter: <span className="font-semibold text-amber-400">{currentUser?.name}</span> • Review final itemized bill and prepare guest invoice.
            </p>
          </div>
        </div>
      </header>

      {cartItems.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center space-y-4">
          <UtensilsCrossed size={48} className="mx-auto text-slate-600" />
          <h3 className="text-xl font-bold text-white">No active unpaid order for Table {selectedTable}</h3>
          <p className="text-xs text-slate-400">Please select an occupied table with a served order to generate bill.</p>
          <Link
            to={ROUTES.tableManagement}
            className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            Go to Table Map
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Itemized Table */}
          <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400">
                  Orders: {orderNumbersList || `ORD-101`}
                </span>
                <h2 className="text-xl font-bold text-white">Ordered Items Summary</h2>
              </div>
              <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-400 border border-indigo-500/20">
                {cartItems.length} Dishes
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
              <div className="grid grid-cols-[1.4fr_0.35fr_0.35fr] gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                <span>Item Name</span>
                <span>Qty</span>
                <span>Amount</span>
              </div>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[1.4fr_0.35fr_0.35fr] gap-3 border-b border-slate-800/60 px-4 py-3.5 text-xs text-slate-300 last:border-b-0"
                >
                  <span className="font-semibold text-white">{item.name}</span>
                  <span>x{item.quantity}</span>
                  <span className="font-bold text-amber-400">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Invoice Summary Card */}
          <aside className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-6 h-fit">
            <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-4">Invoice Total</h2>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between"><span>GST & Taxes (8%)</span><span>{formatCurrency(tax)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>{formatCurrency(discount)}</span></div>
              <div className="flex justify-between border-t border-slate-800 pt-3 text-base font-extrabold text-white">
                <span>Grand Total</span>
                <span className="text-amber-400">{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={() => navigate(ROUTES.payment)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-amber-500/20 hover:bg-amber-400 transition"
              >
                <CreditCard size={18} /> Proceed to Payment <ArrowRight size={18} />
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
