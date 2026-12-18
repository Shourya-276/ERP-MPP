import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { PaymentMilestone } from '@/features/operations/projects/projectFinancialsTypes';

interface CreatePaymentTemplateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaveTemplate: (title: string, milestones: PaymentMilestone[]) => void;
}

interface DraftRow {
  id: string;
  name: string;
  percentage: string;
}

const CreatePaymentTemplateModal = ({
  open,
  onOpenChange,
  onSaveTemplate,
}: CreatePaymentTemplateModalProps) => {
  const [templateName, setTemplateName] = useState('');
  const [rows, setRows] = useState<DraftRow[]>([
    { id: 'term-1', name: '', percentage: '' },
  ]);

  useEffect(() => {
    if (open) {
      setTemplateName('');
      setRows([{ id: 'term-1', name: '', percentage: '' }]);
    }
  }, [open]);

  const handleSave = () => {
    if (!templateName.trim()) return;
    const milestones: PaymentMilestone[] = rows
      .filter((r) => r.name.trim())
      .map((r) => ({
        id: r.id,
        name: r.name.trim(),
        percentage: r.percentage.trim() || '0.00',
      }));
    onSaveTemplate(templateName.trim(), milestones);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">
            Create New Template
          </DialogTitle>
          <p className="text-[11px] text-gray-500">
            Add payment milestones and percentages
          </p>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Template Name
            </label>
            <input
              type="text"
              placeholder="e.g., Flexi Payment Plan"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-700">
              Payment Milestones
            </p>
            <div className="grid grid-cols-12 gap-2 text-[10px] font-semibold text-gray-500">
              <span className="col-span-7">Milestone / Stage</span>
              <span className="col-span-4">Percentage</span>
            </div>

            {rows.map((row, idx) => (
              <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  placeholder="e.g., Token amount"
                  value={row.name}
                  onChange={(e) =>
                    setRows((prev) =>
                      prev.map((r) =>
                        r.id === row.id ? { ...r, name: e.target.value } : r
                      )
                    )
                  }
                  className="col-span-7 h-8 px-2.5 rounded-md border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
                />
                <div className="col-span-4 relative">
                  <input
                    type="text"
                    placeholder="0"
                    value={row.percentage}
                    onChange={(e) =>
                      setRows((prev) =>
                        prev.map((r) =>
                          r.id === row.id
                            ? { ...r, percentage: e.target.value }
                            : r
                        )
                      )
                    }
                    className="w-full h-8 pl-2.5 pr-6 rounded-md border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-gray-400">
                    %
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove milestone ${idx + 1}`}
                  disabled={rows.length === 1}
                  onClick={() =>
                    setRows((prev) => prev.filter((r) => r.id !== row.id))
                  }
                  className="col-span-1 p-1.5 rounded text-gray-400 hover:text-red-500 disabled:opacity-30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setRows((prev) => [
                  ...prev,
                  { id: `term-${Date.now()}`, name: '', percentage: '' },
                ])
              }
              className="w-full h-8 rounded-lg border border-dashed border-gray-300 text-xs font-semibold text-gray-600 hover:bg-gray-50 inline-flex items-center justify-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Payment Term</span>
            </button>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!templateName.trim()}
            onClick={handleSave}
            className="px-3.5 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] disabled:opacity-40"
          >
            Save Template
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePaymentTemplateModal;
