import React from 'react';
import TableSearchBar from './TableSearchBar';
import { cn } from '@/lib/utils';

interface TableHeaderProps {
  title?: string;
  titleClassName?: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  headerActions?: React.ReactNode;
  filterTabs?: React.ReactNode;
  showSearchBar?: boolean;
  catClassName?: string;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  title,
  titleClassName,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  headerActions,
  filterTabs,
  showSearchBar = true,
  catClassName,
}) => {
  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {title && (
          <div className="flex items-center gap-4">
            <h2 className={cn("text-3xl font-black text-[#1a1a1a] tracking-tight whitespace-nowrap", titleClassName)}>
              {title}
            </h2>
          </div>
        )}
        
        {showSearchBar && (
          <TableSearchBar
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={onSearchChange}
            catClassName={catClassName}
          />
        )}
      </div>

      {(filterTabs || headerActions) && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 border-b border-gray-100 pb-3">
          {filterTabs ? filterTabs : <div />}
          {headerActions && (
            <div className="flex items-center gap-3">
              {headerActions}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TableHeader;
