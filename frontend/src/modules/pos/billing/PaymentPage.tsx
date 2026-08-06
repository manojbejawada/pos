import React, { useState } from 'react';
import { CheckCircle2, CreditCard, DollarSign, QrCode, Receipt, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { PAYMENT_METHODS, ROUTES } from '../shared/constants';
import { formatCurrency } from '../shared/helpers';
import type { PaymentMethodType } from '../shared/types';

export const PaymentPage: React.FC = () => {
  const { selectedTable, orders, updateOrderStatus, markTableCleaning, markTableCleaned } = usePOS();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('Cash');
  const [isPaidSuccess, setIsPaidSuccess] = useState(false);
  const navigate = useNavigate();

  const unpaidOrders = orders.filter(
    (o) => o.tableNumber === selectedTable && o.status !== 'Paid',
  );

  const allItems = unpaidOrders.flatMap((o) => o.items);
  const subtotal = allItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  const handlePayNow = () => {
    if (unpaidOrders.length === 0) return;
    unpaidOrders.forEach((o) => updateOrderStatus(o.id, 'Paid'));
    markTableCleaning(selectedTable); // Moves table to Cleaning process!
    setIsPaidSuccess(true);
  };

  const getMethodIcon = (method: PaymentMethodType) => {
    switch (method) {
      case 'Cash':
        return <DollarSign size={20} />;
      case 'Card':
        return <CreditCard size={20} />;
      case 'UPI':
        return <QrCode size={20} />;
      default:
        return <Wallet size={20} />;
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <header className="rounded-[28px] border border-slate-800/80 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
        <h1 className="text-3xl font-extrabold text-white">Payment Portal • Table {selectedTable}</h1>
        <p className="mt-1 text-sm text-slate-400">
          Select customer preferred payment method and confirm checkout transaction.
        </p>
      </header>

      {isPaidSuccess ? (
        <div className="rounded-[32px] border border-emerald-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/30 p-8 shadow-2xl text-center space-y-6 max-w-2xl mx-auto">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CheckCircle2 size={48} />
          </div>
          <div>
            <span className="rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              Payment Completed
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Transaction Successful!</h2>
            <p className="mt-2 text-sm text-slate-300">
              Table {selectedTable} has been moved to <span className="font-bold text-sky-400">Cleaning Process</span>. Once sanitized, staff can mark it <span className="font-bold text-emerald-400">Available</span>.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                markTableCleaned(selectedTable);
                navigate(ROUTES.tableManagement);
              }}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-sky-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition"
            >
              ✨ Finish Cleaning & Set Available
            </button>
            <button
              onClick={() => navigate(ROUTES.receipt)}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition"
            >
              <Receipt size={18} /> View Receipt
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Payment Method Selector */}
          <div className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-4">
            <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-3">
              Select Payment Method
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const active = method === selectedMethod;
                return (
                  <button
                    key={method}
                    onClick={() => setSelectedMethod(method)}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400 font-bold shadow-md'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className={`rounded-xl p-2.5 ${active ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                      {getMethodIcon(method)}
                    </div>
                    <span>{method}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Summary */}
          <aside className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white border-b border-slate-800 pb-3">Payment Details</h2>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between"><span>Table Number</span><span className="font-bold text-white">{selectedTable}</span></div>
                <div className="flex justify-between"><span>Total Bill</span><span>{formatCurrency(grandTotal)}</span></div>
                <div className="flex justify-between"><span>Selected Method</span><span className="font-bold text-amber-400">{selectedMethod}</span></div>
                <div className="flex justify-between border-t border-slate-800 pt-3 text-base font-extrabold text-white">
                  <span>Payable Amount</span>
                  <span className="text-amber-400">{formatCurrency(grandTotal)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayNow}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-400 transition"
            >
              <CheckCircle2 size={20} /> Complete Payment ({formatCurrency(grandTotal)})
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
