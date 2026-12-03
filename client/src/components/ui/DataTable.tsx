import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Array<DataTableColumn<T>>;
  rows: T[];
  rowKey: (row: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  loading?: boolean;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyTitle = 'No matching records',
  emptyDescription = 'Adjust your active filters or check back when records are created.',
  loading = false,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="space-y-2 p-4" aria-busy="true" aria-label="Loading records">
        {[1, 2, 3, 4].map((idx) => (
          <div key={idx} className="h-10 w-full animate-pulse rounded bg-[#F3F5F8]" />
        ))}
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="px-4 py-8 text-center">
        <p className="text-sm font-medium text-[#17202A]">{emptyTitle}</p>
        <p className="mt-1 text-xs text-[#778394]">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#D7DDE5] bg-[#FAFBFC]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-4 py-2.5 text-xs font-semibold text-[#465466] whitespace-nowrap ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E9F0] bg-white">
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              className="transition-colors duration-100 hover:bg-[#FAFBFC]"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-2.5 text-sm text-[#17202A] ${
                    col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                  }`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
