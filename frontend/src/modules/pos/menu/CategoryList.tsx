import { MENU_CATEGORIES } from '../shared/constants';

interface Props {
  selectedCategory: string;
  onSelect: (category: string) => void;
}

export const CategoryList = ({ selectedCategory, onSelect }: Props) => {
  const categories = ['All', ...MENU_CATEGORIES];

  return (
    <div className="flex flex-col gap-2">
      {categories.map((category) => {
        const active = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 ${
              active
                ? 'border-brand-500 bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};
