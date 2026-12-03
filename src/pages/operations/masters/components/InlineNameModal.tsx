import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface InlineNameModalProps {
  open: boolean;
  title: string;
  fieldLabel: string;
  placeholder?: string;
  initialValue?: string;
  submitLabel?: string;
  onClose: () => void;
  onSubmit: (value: string) => void;
}

const InlineNameModal = ({
  open,
  title,
  fieldLabel,
  placeholder = 'Enter value',
  initialValue = '',
  submitLabel = 'Save',
  onClose,
  onSubmit,
}: InlineNameModalProps) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (open) {
      setValue(initialValue);
    }
  }, [open, initialValue]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inline-name-modal-title"
    >
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2
            id="inline-name-modal-title"
            className="text-sm font-bold text-gray-900"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-800 mb-1.5">
              {fieldLabel} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              autoFocus
              placeholder={placeholder}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!value.trim()}
              className="h-9 px-4 rounded-lg bg-[#4A1D59] hover:bg-[#371D45] text-white text-xs font-semibold disabled:opacity-40"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InlineNameModal;
