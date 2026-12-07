import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface TowerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialName?: string;
  initialRera?: string;
  mode: 'add' | 'edit';
  onSave: (name: string, reraNumber: string) => void;
  onDelete?: () => void;
}

const TowerModal = ({
  open,
  onOpenChange,
  initialName = '',
  initialRera = '',
  mode,
  onSave,
  onDelete,
}: TowerModalProps) => {
  const [name, setName] = useState(initialName);
  const [reraNumber, setReraNumber] = useState(initialRera);

  useEffect(() => {
    if (open) {
      setName(initialName);
      setReraNumber(initialRera);
    }
  }, [open, initialName, initialRera]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSave(name.trim(), reraNumber.trim());
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">
            {mode === 'add' ? 'Add Tower' : 'Update Tower'}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Tower Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Tower A"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              RERA Number
            </label>
            <input
              type="text"
              placeholder="e.g. P52100012345"
              value={reraNumber}
              onChange={(e) => setReraNumber(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:justify-between">
          {mode === 'edit' && onDelete ? (
            <button
              type="button"
              onClick={() => {
                onDelete();
                onOpenChange(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 mr-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Tower</span>
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!name.trim()}
              onClick={handleSubmit}
              className="px-3 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#371D45] disabled:opacity-40"
            >
              {mode === 'add' ? 'Add Tower' : 'Update Tower'}
            </button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TowerModal;
