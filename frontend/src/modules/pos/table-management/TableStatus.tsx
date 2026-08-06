export const TableStatus = () => {
  return (
    <div className="flex flex-wrap gap-2 text-sm text-slate-400">
      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-400">Available</span>
      <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-rose-400">Occupied</span>
      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-amber-400">Reserved</span>
      <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sky-400">Cleaning</span>
    </div>
  );
};
