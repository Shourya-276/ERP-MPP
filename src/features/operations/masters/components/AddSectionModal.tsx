import { useState } from 'react';
import { X } from 'lucide-react';
import type { CustomMasterSection } from '@/features/operations/masters/mastersTypes';

interface AddSectionModalProps {
  open: boolean;
  onClose: () => void;
  onSaveSection: (section: CustomMasterSection) => void;
}

const AddSectionModal = ({
  open,
  onClose,
  onSaveSection,
}: AddSectionModalProps) => {
  const [title, setTitle] = useState('');
  const [purpose, setPurpose] = useState('');
  const [initialItem, setInitialItem] = useState('');

  if (!open) return null;

  const reset = () => {
    setTitle('');
    setPurpose('');
    setInitialItem('');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;

    onSaveSection({
      id: `section-${Date.now()}`,
      title: title.trim(),
      purpose: purpose.trim(),
      items: initialItem.trim()
        ? [
          {
            id: `item-${Date.now()}`,
            label: initialItem.trim(),
            enabled: true,
          },
        ]
        : [],
    });

    reset();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-master-section-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2
            id="add-master-section-title"
            className="text-sm font-bold text-gray-900"
          >
            Add New Section
          </h2>
          <button
            type="button"
            aria-label="Close Add New Section modal"
            onClick={handleClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Section Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              autoFocus
              placeholder="ex. Facing Directions"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              Purpose
            </label>
            <input
              type="text"
              placeholder="ex. Used in Unit inventory details"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              First Configuration Item (optional)
            </label>
            <input
              type="text"
              placeholder="ex. East Facing"
              value={initialItem}
              onChange={(e) => setInitialItem(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="h-9 px-4 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="h-9 px-4 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold disabled:opacity-40"
            >
              Create Section
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSectionModal;
