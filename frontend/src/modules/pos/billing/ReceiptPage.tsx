import React from 'react';
import { Printer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { ROUTES } from '../shared/constants';
import { formatCurrency } from '../shared/helpers';

export const ReceiptPage: React.FC = () => {
  const { selectedTable, orders, currentUser } = usePOS();
  const navigate = useNavigate();

  const tableOrders = orders.filter((o) => o.tableNumber === selectedTable);
  const items = tableOrders.flatMap((o) => o.items);
  const orderNumStr = tableOrders.map((o) => o.orderNumber).join(', ') || 'ORD-101';

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">Official Guest Invoice</p>
            <h1 className="mt-1 text-3xl font-extrabold text-white">Aurora Bistro</h1>
            <p className="text-xs text-slate-400">123 Culinary Boulevard • Fine Dining POS</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400 font-extrabold border border-amber-500/30">
            AB
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-300">
          <div>
            <span className="block text-slate-500">Order Reference</span>
            <span className="font-bold text-white text-xs">{orderNumStr}</span>
          </div>
          <div>
            <span className="block text-slate-500">Table Number</span>
            <span className="font-bold text-amber-400 text-sm">Table {selectedTable}</span>
          </div>
          <div>
            <span className="block text-slate-500">Date & Time</span>
            <span className="font-bold text-white">{new Date().toLocaleString()}</span>
          </div>
          <div>
            <span className="block text-slate-500">Waitstaff</span>
            <span className="font-bold text-white">{tableOrders[0]?.waiterName || currentUser?.name || 'Waiter Alex'}</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80">
          <div className="grid grid-cols-[1.2fr_0.4fr_0.4fr] gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
            <span>Item</span>
            <span>Qty</span>
            <span>Price</span>
          </div>
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[1.2fr_0.4fr_0.4fr] gap-3 border-b border-slate-800/60 px-4 py-3 text-xs text-slate-300 last:border-b-0">
              <span className="font-semibold text-white">{item.name}</span>
              <span>x{item.quantity}</span>
              <span className="font-bold text-amber-400">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs space-y-2 text-slate-300">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between"><span>Taxes (8%)</span><span>{formatCurrency(tax)}</span></div>
          <div className="flex justify-between border-t border-slate-800 pt-2 text-base font-extrabold text-white">
            <span>Grand Total Paid</span>
            <span className="text-emerald-400">{formatCurrency(grandTotal)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <div>
            <p className="text-xs font-bold text-white">Digital Copy QR Code</p>
            <p className="text-[10px] text-slate-400">Scan with phone camera to download PDF</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-slate-700 text-xs font-bold text-slate-400">
            QR CODE
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 py-3.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition"
          >
            <Printer size={16} /> Print Official Receipt
          </button>
          <button
            onClick={() => navigate(ROUTES.tableManagement)}
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3.5 text-xs font-bold text-slate-200 hover:text-white transition"
          >
            Back to Table Management
          </button>
        </div>
      </div>
    </div>
  );
};
