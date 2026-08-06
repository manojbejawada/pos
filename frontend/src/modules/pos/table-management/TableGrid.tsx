import type { TableItem } from '../shared/types';
import { TableCard } from './TableCard';

interface Props {
  tables: TableItem[];
  onSelectTable: (table: string) => void;
}

export const TableGrid = ({ tables, onSelectTable }: Props) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tables.map((table) => (
        <TableCard key={table.id} table={table} onSelectTable={onSelectTable} />
      ))}
    </div>
  );
};
