import React from 'react';
import { ActionConfig } from '@/features/sales/types/salesTable';
import { Edit2, Eye, FileText, History, Phone, Trash2, MessageCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export interface LeadActionHandlers<T = Record<string, unknown>> {
  onEdit?: (item: T, e: React.MouseEvent) => void;
  onView?: (item: T, e: React.MouseEvent) => void;
  onNotes?: (item: T, e: React.MouseEvent) => void;
  onHistory?: (item: T, e: React.MouseEvent) => void;
  onWhatsapp?: (item: T, e: React.MouseEvent) => void;
  onCall?: (item: T, e: React.MouseEvent) => void;
  onDelete?: (item: T, e: React.MouseEvent) => void;
}

export function createLeadActions<T = Record<string, unknown>>(handlers: LeadActionHandlers<T>): ActionConfig<T>[] {
  const actions: ActionConfig<T>[] = [];

  if (handlers.onEdit) {
    actions.push({
      key: 'edit',
      label: 'Edit',
      icon: Edit2,
      colorClass: 'p-1.5 hover:bg-blue-50 rounded-xl text-blue-400 hover:text-blue-600 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onEdit?.(item, e),
    });
  }

  if (handlers.onView) {
    actions.push({
      key: 'view',
      label: 'View',
      icon: Eye,
      colorClass: 'p-1.5 hover:bg-green-50 rounded-xl text-green-400 hover:text-green-600 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onView?.(item, e),
    });
  }

  if (handlers.onNotes) {
    actions.push({
      key: 'notes',
      label: 'Notes',
      icon: FileText,
      colorClass: 'p-1.5 hover:bg-green-50 rounded-xl text-green-400 hover:text-green-600 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onNotes?.(item, e),
    });
  }

  if (handlers.onHistory) {
    actions.push({
      key: 'history',
      label: 'History',
      icon: History,
      colorClass: 'p-1.5 hover:bg-amber-50 rounded-xl text-amber-400 hover:text-amber-600 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onHistory?.(item, e),
    });
  }

  if (handlers.onWhatsapp) {
    actions.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      icon: FaWhatsapp,
      colorClass: 'p-1.5 hover:bg-green-50 rounded-xl text-green-500 hover:text-green-700 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onWhatsapp?.(item, e),
    });
  }

  if (handlers.onCall) {
    actions.push({
      key: 'call',
      label: 'Call',
      icon: Phone,
      colorClass: 'p-1.5 hover:bg-blue-50 rounded-xl text-blue-500 hover:text-blue-700 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onCall?.(item, e),
    });
  }

  if (handlers.onDelete) {
    actions.push({
      key: 'delete',
      label: 'Delete',
      icon: Trash2,
      colorClass: 'p-1.5 hover:bg-red-50 rounded-xl text-red-400 hover:text-red-600 transition-all shadow-sm bg-white border border-gray-50',
      onClick: (item, e) => handlers.onDelete?.(item, e),
    });
  }

  return actions;
}

export default createLeadActions;
