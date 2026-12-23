import React from 'react';
import { ActionConfig } from '@/features/sales/types/salesTable';
import { cn } from '@/lib/utils';

interface ActionButtonsProps<T = Record<string, unknown>> {
  actions: ActionConfig<T>[];
  item: T;
  containerClassName?: string;
  variant?: 'boxed' | 'plain';
}

export function ActionButtons<T = Record<string, unknown>>({
  actions,
  item,
  containerClassName,
  variant = 'boxed'
}: ActionButtonsProps<T>) {
  if (!actions || actions.length === 0) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1.5 transition-all", containerClassName)}>
      {actions.map((action) => {
        if (action.show && !action.show(item)) {
          return null;
        }

        const IconComponent = action.icon;

        const defaultClass = variant === 'boxed'
          ? "p-1.5 rounded-xl transition-all shadow-sm bg-white border border-gray-50"
          : "transition-colors";

        return (
          <button
            key={action.key || action.label}
            onClick={(e) => {
              e.stopPropagation();
              action.onClick(item, e);
            }}
            className={cn(
              defaultClass,
              action.colorClass,
              action.key === 'call' && 'lg:hidden'
            )}
            title={action.label}
            type="button"
          >
            {React.isValidElement(IconComponent) ? (
              IconComponent
            ) : typeof IconComponent === 'function' || (typeof IconComponent === 'object' && IconComponent !== null) ? (
              (() => {
                const IconComp = IconComponent as React.ComponentType<{ className?: string }>;
                return <IconComp className="w-4 h-4" />;
              })()
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export default ActionButtons;
