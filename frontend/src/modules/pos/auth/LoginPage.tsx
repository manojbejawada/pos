import React from 'react';
import { ArrowRight, ChefHat, Sparkles, UserCheck, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../shared/POSContext';
import { MOCK_USERS, ROUTES } from '../shared/constants';
import type { User } from '../shared/types';

export const LoginPage: React.FC = () => {
  const { login } = usePOS();
  const navigate = useNavigate();

  const handleUserSelect = (user: User) => {
    login(user);
    if (user.role === 'kitchen') {
      navigate(ROUTES.kitchen);
    } else {
      navigate(ROUTES.tableManagement);
    }
  };

  const waiters = MOCK_USERS.filter((u) => u.role === 'waiter');
  const chefs = MOCK_USERS.filter((u) => u.role === 'kitchen');

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-600 shadow-xl shadow-amber-500/20">
            <Utensils size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Aurora Bistro POS
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Select your staff profile or role to enter the system.
          </p>
        </div>

        {/* Login Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* WAITER LOGIN CARD */}
          <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:border-amber-500/50 transition duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-amber-500/10 p-4 text-amber-400 border border-amber-500/20">
                  <UserCheck size={28} />
                </div>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                  Waiter Portal
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">Waiter Login</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Greet incoming customers, find available tables, take menu items, send orders directly to kitchen, and serve cooked dishes.
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Select Waiter Staff:</p>
                <div className="space-y-2">
                  {waiters.map((waiter) => (
                    <button
                      key={waiter.id}
                      onClick={() => handleUserSelect(waiter)}
                      className="group flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 text-left transition hover:border-amber-500/60 hover:bg-slate-900"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={waiter.avatar}
                          alt={waiter.name}
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-amber-500/30"
                        />
                        <div>
                          <p className="font-semibold text-white group-hover:text-amber-400 transition">{waiter.name}</p>
                          <p className="text-xs text-slate-400">{waiter.badge}</p>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* KITCHEN LOGIN CARD */}
          <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:border-sky-500/50 transition duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="rounded-2xl bg-sky-500/10 p-4 text-sky-400 border border-sky-500/20">
                  <ChefHat size={28} />
                </div>
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-400">
                  Kitchen Portal
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">Kitchen (Cook) Login</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Receive live orders sent by waiters, accept orders to start cooking in process, mark cooked items ready for waiter pickup.
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Select Kitchen Staff:</p>
                <div className="space-y-2">
                  {chefs.map((chef) => (
                    <button
                      key={chef.id}
                      onClick={() => handleUserSelect(chef)}
                      className="group flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5 text-left transition hover:border-sky-500/60 hover:bg-slate-900"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={chef.avatar}
                          alt={chef.name}
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-sky-500/30"
                        />
                        <div>
                          <p className="font-semibold text-white group-hover:text-sky-400 transition">{chef.name}</p>
                          <p className="text-xs text-slate-400">{chef.badge}</p>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Quick Start Banner */}
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-center text-xs text-amber-300 flex items-center justify-center gap-2">
          <Sparkles size={16} />
          <span>Tip: You can switch seamlessly between Waiter and Kitchen views anytime using the top navigation bar!</span>
        </div>
      </div>
    </div>
  );
};
