import React, { useState } from 'react';
import { Bell, ChefHat, Clock, CreditCard, LayoutGrid, LogOut, RefreshCw, ShoppingCart, User as UserIcon, Utensils, UtensilsCrossed, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { usePOS } from './POSContext';
import { ROUTES } from './constants';

export const Navbar: React.FC = () => {
  const { currentUser, switchRole, logout, selectedTable, cart, orders, notifications, dismissNotification } = usePOS();
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const activeCartItems = cart[selectedTable] || [];
  const cartCount = activeCartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Ready to serve count for Waiters
  const readyOrders = orders.filter((o) => o.status === 'Cooked');
  const readyCount = readyOrders.length;

  // New orders count for Kitchen
  const newOrders = orders.filter((o) => o.status === 'Sent to Kitchen');
  const newCount = newOrders.length;

  const unreadNotifications = notifications.filter((n) => !n.read);

  if (!currentUser) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand logo & role */}
        <div className="flex items-center gap-4">
          <Link to={currentUser.role === 'kitchen' ? ROUTES.kitchen : ROUTES.tableManagement} className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 font-bold text-white shadow-md shadow-amber-500/20 transition group-hover:scale-105">
              <Utensils size={20} />
            </div>
            <div>
              <span className="block text-lg font-bold text-white tracking-tight">Aurora Bistro</span>
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-amber-400">
                POS System
              </span>
            </div>
          </Link>

          {/* Quick Role Switcher Pill */}
          <div className="hidden md:flex items-center rounded-full border border-slate-800 bg-slate-900/90 p-1">
            <button
              onClick={() => {
                switchRole('waiter');
                navigate(ROUTES.tableManagement);
              }}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                currentUser.role === 'waiter'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserIcon size={14} /> Waiter View
            </button>
            <button
              onClick={() => {
                switchRole('kitchen');
                navigate(ROUTES.kitchen);
              }}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                currentUser.role === 'kitchen'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ChefHat size={14} /> Kitchen View {newCount > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white px-1">{newCount}</span>}
            </button>
          </div>
        </div>

        {/* Navigation Links based on role */}
        <nav className="hidden lg:flex items-center gap-1">
          {currentUser.role === 'waiter' ? (
            <>
              <Link
                to={ROUTES.tableManagement}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.tableManagement
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <LayoutGrid size={16} /> Tables
              </Link>
              <Link
                to={ROUTES.menu}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.menu
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <UtensilsCrossed size={16} /> Menu
              </Link>
              <Link
                to={ROUTES.cart}
                className={`relative flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.cart
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <ShoppingCart size={16} /> Cart
                {cartCount > 0 && (
                  <span className="ml-1 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-slate-950">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link
                to={ROUTES.waiterOrders}
                className={`relative flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.waiterOrders
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Clock size={16} /> Active Orders
                {readyCount > 0 && (
                  <span className="flex h-5 min-w-5 animate-bounce items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-slate-950 px-1.5">
                    {readyCount} ready
                  </span>
                )}
              </Link>
              <Link
                to={ROUTES.billing}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.billing
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <CreditCard size={16} /> Billing
              </Link>
            </>
          ) : (
            <>
              <Link
                to={ROUTES.kitchen}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.kitchen
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <ChefHat size={18} /> Kitchen Display Board
                {newCount > 0 && (
                  <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-bold text-white">
                    {newCount} New
                  </span>
                )}
              </Link>
              <Link
                to={ROUTES.menu}
                className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-semibold transition ${
                  location.pathname === ROUTES.menu
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <UtensilsCrossed size={16} /> View Menu Stock
              </Link>
            </>
          )}
        </nav>

        {/* User Info & Notification bell & Logout */}
        <div className="flex items-center gap-3">
          {/* Notifications bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <Bell size={18} />
              {unreadNotifications.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white px-1">
                  {unreadNotifications.length}
                </span>
              )}
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-2xl backdrop-blur-xl z-50">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="font-semibold text-white">Live Notifications</h4>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">No new notifications.</p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`flex items-start justify-between gap-2 rounded-xl p-3 text-xs ${
                          notif.type === 'order_cooked'
                            ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                            : notif.type === 'cooking_started'
                            ? 'border border-sky-500/30 bg-sky-500/10 text-sky-300'
                            : 'border border-slate-800 bg-slate-950/70 text-slate-300'
                        }`}
                      >
                        <div>
                          <p className="font-medium">{notif.message}</p>
                          <span className="mt-1 block text-[10px] text-slate-400">{notif.timestamp}</span>
                        </div>
                        <button
                          onClick={() => dismissNotification(notif.id)}
                          className="text-slate-400 hover:text-white"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User profile card */}
          <div className="flex items-center gap-3 border-l border-slate-800 pl-3">
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt={currentUser.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-amber-500/30"
            />
            <div className="hidden sm:block text-left">
              <span className="block text-xs font-bold text-white">{currentUser.name}</span>
              <span className="block text-[10px] font-semibold text-amber-400 uppercase tracking-wider">
                {currentUser.badge || currentUser.role}
              </span>
            </div>

            <button
              onClick={() => {
                logout();
                navigate(ROUTES.login);
              }}
              title="Logout / Switch Account"
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-400 transition hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex items-center justify-around border-t border-slate-800/80 bg-slate-950 px-2 py-2 text-xs">
        {currentUser.role === 'waiter' ? (
          <>
            <Link to={ROUTES.tableManagement} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <LayoutGrid size={16} /> Tables
            </Link>
            <Link to={ROUTES.menu} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <UtensilsCrossed size={16} /> Menu
            </Link>
            <Link to={ROUTES.cart} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <ShoppingCart size={16} /> Cart ({cartCount})
            </Link>
            <Link to={ROUTES.waiterOrders} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <Clock size={16} /> Orders ({readyCount})
            </Link>
            <Link to={ROUTES.billing} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <CreditCard size={16} /> Bill
            </Link>
          </>
        ) : (
          <>
            <Link to={ROUTES.kitchen} className="flex flex-col items-center text-slate-300 hover:text-amber-400">
              <ChefHat size={16} /> Kitchen ({newCount} New)
            </Link>
            <button onClick={() => switchRole('waiter')} className="flex flex-col items-center text-slate-400">
              <RefreshCw size={16} /> Switch to Waiter
            </button>
          </>
        )}
      </div>
    </header>
  );
};
