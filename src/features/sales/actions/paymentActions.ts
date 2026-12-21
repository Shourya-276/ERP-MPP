import React from 'react';
import { ActionConfig } from '@/features/sales/types/salesTable';
import { MessageSquare, History, Phone, Trash2 } from 'lucide-react';

export interface PaymentActionHandlers<T = Record<string, unknown>> {
  onComments?: (item: T, e: React.MouseEvent) => void;
  onHistory?: (item: T, e: React.MouseEvent) => void;
  onCall?: (item: T, e: React.MouseEvent) => void;
  onDelete?: (item: T, e: React.MouseEvent) => void;
}

export function createPaymentActions<T = Record<string, unknown>>(handlers: PaymentActionHandlers<T>): ActionConfig<T>[] {
  const actions: ActionConfig<T>[] = [];

  if (handlers.onComments) {
    actions.push({
      key: 'comments',
      label: 'Comments',
      icon: MessageSquare,
      colorClass: 'text-blue-400 hover:text-blue-600 transition-colors',
      onClick: (item, e) => handlers.onComments?.(item, e),
    });
  }

  if (handlers.onHistory) {
    actions.push({
      key: 'history',
      label: 'History',
      icon: History,
      colorClass: 'text-purple-400 hover:text-purple-600 transition-colors',
      onClick: (item, e) => handlers.onHistory?.(item, e),
    });
  }

  if (handlers.onCall) {
    actions.push({
      key: 'call',
      label: 'Call',
      icon: Phone,
      colorClass: 'text-green-500 hover:text-green-700 transition-colors',
      onClick: (item, e) => handlers.onCall?.(item, e),
    });
  }

  if (handlers.onDelete) {
    actions.push({
      key: 'delete',
      label: 'Delete',
      icon: Trash2,
      colorClass: 'text-red-400 hover:text-red-600 transition-colors',
      onClick: (item, e) => handlers.onDelete?.(item, e),
    });
  }

  return actions;
}

export default createPaymentActions;
