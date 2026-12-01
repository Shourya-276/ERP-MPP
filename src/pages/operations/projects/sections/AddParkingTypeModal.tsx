import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AddParkingTypeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddType: (name: string, price: string) => void;
}

const AddParkingTypeModal = ({
  open,
  onOpenChange,
  onAddType,
}: AddParkingTypeModalProps) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (open) {
      setName('');
      setPrice('');
    }
  }, [open]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    const formattedPrice = price.trim() || '₹0';
    onAddType(name.trim(), formattedPrice);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">
            Add New Parking Type
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 py-2">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Parking Type Name
            </label>
            <input
              type="text"
              placeholder="Enter parking type"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Parking Price per Unit
            </label>
            <input
              type="text"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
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
            disabled={!name.trim()}
            onClick={handleSubmit}
            className="px-3 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#371D45] disabled:opacity-40"
          >
            Add Type
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddParkingTypeModal;
