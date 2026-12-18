import React from 'react';

interface TableEmptyStateProps {
  message?: string;
  colSpan?: number;
}

export const TableEmptyState: React.FC<TableEmptyStateProps> = ({
  message = "No data available",
  colSpan = 8
}) => {
  return (
    <tr>
      <td colSpan={colSpan} className="py-12 text-center text-gray-400 font-bold text-sm">
        {message}
      </td>
    </tr>
  );
};

export default TableEmptyState;
