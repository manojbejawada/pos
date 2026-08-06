import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ChefHat, MessageSquare, Plus, Send, ShoppingBag, Trash2, UtensilsCrossed } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { ROUTES } from '../shared/constants';
import { formatCurrency } from '../shared/helpers';

export const CartPage: React.FC = () => {
  const { selectedTable, cart, orders, updateCartQuantity, updateCartNotes, removeFromCart, clearCart, sendOrderToKitchen, currentUser } = usePOS();
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [orderSentSuccess, setOrderSentSuccess] = useState(false);
  const [sentOrderNum, setSentOrderNum] = useState('');
  const navigate = useNavigate();

  const cartItems = cart[selectedTable] || [];
  const isEmpty = cartItems.length === 0;

  // Existing unpaid orders for this table
  const existingOrders = orders.filter((o) => o.tableNumber === tableNumberOrSelected(selectedTable) && o.status !== 'Paid');
  const hasPreviousOrders = existingOrders.length > 0;
  const previousItems = existingOrders.flatMap((o) => o.items);

  function tableNumberOrSelected(table: string) {
    return table;
  }

  const newSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const newTax = newSubtotal * 0.08;

  // Combined total including previous orders for this bill
  const prevSubtotal = previousItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const combinedSubtotal = prevSubtotal + newSubtotal;
  const combinedGrandTotal = combinedSubtotal * 1.08;

  const handleSendToKitchen = () => {
    if (isEmpty) return;
    const newOrder = sendOrderToKitchen(selectedTable, kitchenNotes);
    if (newOrder) {
      setSentOrderNum(newOrder.orderNumber);
      setOrderSentSuccess(true);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <header className="rounded-[28px] border border-slate-800/80 bg-slate-900/75 p-6 shadow-soft backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">
                <ShoppingBag size={14} /> Waiter Order Checkout
              </span>
              {hasPreviousOrders && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-extrabold text-sky-400">
                  <Plus size={12} /> Add-on Order for Table {selectedTable}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-white">Order Cart • Table {selectedTable}</h1>
            <p className="mt-1 text-sm text-slate-400">
              Waitstaff: <span className="font-semibold text-amber-400">{currentUser?.name}</span> • {hasPreviousOrders ? 'Customer requested additional items. Send new items to kitchen to add to the same bill.' : 'Review dish quantities and send order list to kitchen cook.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={ROUTES.menu}
              className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white transition"
            >
              + Add More Dishes
            </Link>
          </div>
        </div>
      </header>

      {/* Success Modal / Screen */}
      {orderSentSuccess ? (
        <div className="rounded-[32px] border border-emerald-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/30 p-8 shadow-2xl text-center space-y-6 max-w-2xl mx-auto">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CheckCircle2 size={48} />
          </div>
          <div>
            <span className="rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              {hasPreviousOrders ? 'Additional Order Sent to Kitchen' : 'Order Sent to Kitchen'}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Order {sentOrderNum} Dispatched!</h2>
            <p className="mt-2 text-sm text-slate-300">
              The kitchen staff (Cook) has been notified. These new items will automatically combine into the <span className="font-bold text-amber-400">same bill</span> for Table {selectedTable}!
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate(ROUTES.waiterOrders)}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition"
            >
              <ChefHat size={18} /> Track Kitchen Progress
            </button>
            <button
              onClick={() => navigate(ROUTES.tableManagement)}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-bold text-slate-200 hover:text-white transition"
            >
              Return to Tables Grid
            </button>
          </div>
        </div>
      ) : (
        /* Cart Layout Grid */
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Left Column: Cart Items */}
          <div className="space-y-6">
            {/* Existing Active Bill Items Banner */}
            {hasPreviousOrders && (
              <div className="rounded-[24px] border border-sky-500/30 bg-sky-950/30 p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-sky-500/20 pb-3">
                  <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                    <AlertCircle size={18} />
                    <span>Current Active Bill for Table {selectedTable} ({existingOrders.length} Order Tickets)</span>
                  </div>
                  <span className="text-xs text-slate-400">Combined Bill Total: {formatCurrency(prevSubtotal * 1.08)}</span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p className="font-semibold text-slate-400">Already ordered & sent to kitchen:</p>
                  <div className="flex flex-wrap gap-2">
                    {previousItems.map((pi, idx) => (
                      <span key={idx} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1 font-medium text-slate-200">
                        {pi.name} x{pi.quantity} ({pi.isCooked ? '✅ Cooked' : '🔥 Cooking'})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* New Items in Cart */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center justify-between">
                <span>{hasPreviousOrders ? 'New Additional Dishes to Send:' : 'Dishes in Cart:'}</span>
                <span className="text-xs text-amber-400 font-semibold">{cartItems.length} new items</span>
              </h2>

              {isEmpty ? (
                <div className="rounded-[28px] border border-dashed border-slate-800 bg-slate-900/50 p-12 text-center space-y-4">
                  <UtensilsCrossed size={48} className="mx-auto text-slate-600" />
                  <div>
                    <h3 className="text-xl font-bold text-white">No new items added to cart</h3>
                    <p className="text-sm text-slate-400 mt-1">Select additional menu items for Table {selectedTable} to send to kitchen.</p>
                  </div>
                  <Link
                    to={ROUTES.menu}
                    className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
                  >
                    Go to Menu
                  </Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[24px] border border-slate-800 bg-slate-900/80 p-5 shadow-soft space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-2xl object-cover ring-1 ring-slate-700"
                        />
                        <div>
                          <h3 className="text-lg font-bold text-white">{item.name}</h3>
                          <p className="text-xs text-slate-400">{formatCurrency(item.price)} per portion</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(selectedTable, item.id)}
                        className="rounded-xl bg-rose-500/10 p-2.5 text-rose-400 hover:bg-rose-500/20 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400 font-medium">Quantity:</span>
                        <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 p-1">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(selectedTable, item.id, -1)}
                            className="h-8 w-8 rounded-full bg-slate-800 font-bold text-slate-200 hover:bg-slate-700 transition"
                          >
                            −
                          </button>
                          <span className="min-w-6 text-center text-sm font-bold text-amber-400">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(selectedTable, item.id, 1)}
                            className="h-8 w-8 rounded-full bg-amber-500 font-bold text-slate-950 hover:bg-amber-400 transition"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="text-lg font-extrabold text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>

                    {/* Custom item note */}
                    <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs">
                      <MessageSquare size={14} className="text-slate-500" />
                      <input
                        type="text"
                        value={item.notes || ''}
                        onChange={(e) => updateCartNotes(selectedTable, item.id, e.target.value)}
                        placeholder="Special instructions for cook (e.g. Extra spicy, No onions)..."
                        className="w-full bg-transparent text-slate-300 outline-none placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Order Summary & Send Button */}
          <aside className="rounded-[28px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft space-y-6 h-fit">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-xl font-bold text-white">Order Summary</h2>
                <p className="text-xs text-slate-400">Table {selectedTable}</p>
              </div>
              {!isEmpty && (
                <button
                  type="button"
                  onClick={() => clearCart(selectedTable)}
                  className="text-xs font-semibold text-rose-400 hover:underline"
                >
                  Clear New Items
                </button>
              )}
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span>New Items Subtotal</span>
                <span>{formatCurrency(newSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Est. Tax (8%)</span>
                <span>{formatCurrency(newTax)}</span>
              </div>

              {hasPreviousOrders && (
                <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2">
                  <span>Previous Orders Subtotal</span>
                  <span>{formatCurrency(prevSubtotal)}</span>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-lg font-bold text-white">
                <span>Estimated Consolidated Total</span>
                <span className="text-amber-400">{formatCurrency(combinedGrandTotal)}</span>
              </div>
            </div>

            {/* Kitchen Instructions Box */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Kitchen Instructions / Notes
              </label>
              <textarea
                value={kitchenNotes}
                onChange={(e) => setKitchenNotes(e.target.value)}
                placeholder="Add notes for the cook (e.g. Rush order for seated table)..."
                className="min-h-24 w-full rounded-2xl border border-slate-700 bg-slate-950 p-3.5 text-xs text-slate-200 outline-none focus:border-amber-500 transition placeholder:text-slate-500"
              />
            </div>

            {/* SEND TO KITCHEN CTA */}
            <button
              type="button"
              disabled={isEmpty}
              onClick={handleSendToKitchen}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/20 hover:from-amber-400 hover:to-orange-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={20} />
              <span>{hasPreviousOrders ? 'Send Additional Order to Kitchen' : 'Send Order to Kitchen'}</span>
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
