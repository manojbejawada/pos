import { Search } from 'lucide-react';

interface Props {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export const SearchBar = ({ searchTerm, onSearch }: Props) => {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-700/70 bg-slate-950/70 px-4 py-3 shadow-inner shadow-slate-950/60">
      <Search size={18} className="text-slate-400" />
      <input
        value={searchTerm}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search menu items"
        className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
      />
    </label>
  );
};
