import { useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type {
  CustomerCommentRow,
  InventoryUnitCell,
} from '../../types/tlInventory.types';

interface TlCommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit: InventoryUnitCell | null;
  comments: CustomerCommentRow[];
  onAddComment: (comment: string, setReminder: boolean, date: string, time: string) => void;
  onDeleteComment: (id: string) => void;
}

const TlCommentsModal = ({
  isOpen,
  onClose,
  unit,
  comments,
  onAddComment,
  onDeleteComment,
}: TlCommentsModalProps) => {
  const [text, setText] = useState('');
  const [setReminder, setSetReminder] = useState(true);
  const [reminderDate, setReminderDate] = useState('12/12/25');
  const [reminderTime, setReminderTime] = useState('10:00 AM');

  const handleSubmit = () => {
    if (!text.trim()) {
      toast.error('Please enter a comment.');
      return;
    }
    onAddComment(text, setReminder, reminderDate, reminderTime);
    setText('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#1E142D]">
            <span>Comments:</span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#FF7043] text-white text-xs font-bold">
              {unit?.ownerName ?? 'Dattatray Raut'}
            </span>
            <span className="text-gray-400">/</span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#FF7043] text-white text-xs font-bold">
              {unit?.mobile ?? '999999991'}
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full min-w-[680px] text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FDF8FC] border-b border-gray-100 font-bold text-[#4A1D59]">
                  <th className="py-2.5 px-3">Comments</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Added By</th>
                  <th className="py-2.5 px-3">Added Date</th>
                  <th className="py-2.5 px-3 text-center">Reminder</th>
                  <th className="py-2.5 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comments.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF7FD]/60">
                    <td className="py-2.5 px-3 text-gray-800 font-medium">{row.comment}</td>
                    <td className="py-2.5 px-3 text-gray-600">{row.status}</td>
                    <td className="py-2.5 px-3 text-gray-600">{row.addedBy}</td>
                    <td className="py-2.5 px-3 text-gray-600 whitespace-nowrap">{row.addedDate}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="inline-block px-3 py-1 rounded-md bg-[#FF7043] text-white text-[11px] font-bold">
                        {row.reminder}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {row.editable ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Edit comment"
                            onClick={() => setText(row.comment)}
                            className="text-gray-700 hover:text-[#60337C]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Delete comment"
                            onClick={() => onDeleteComment(row.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="inline-block px-3 py-1 rounded-md bg-[#FF7043] text-white text-[11px] font-bold">
                          NA
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs font-medium text-gray-600">
            Showing 1 to {comments.length} of {comments.length} entries
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <textarea
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Comment"
              className="w-full rounded-xl border border-gray-200 p-3 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />

            <div className="space-y-3 text-xs">
              <label className="inline-flex items-center gap-2 font-semibold text-gray-700 cursor-pointer">
                <span>Set Reminder?</span>
                <input
                  type="checkbox"
                  checked={setReminder}
                  onChange={(e) => setSetReminder(e.target.checked)}
                  className="w-4 h-4 accent-[#4E2866] rounded"
                />
              </label>

              {setReminder && (
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-gray-600">Reminder Date:</span>
                    <input
                      type="text"
                      value={reminderDate}
                      onChange={(e) => setReminderDate(e.target.value)}
                      className="h-8 px-2.5 rounded-lg bg-gray-100 border border-gray-200 text-xs w-24"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-gray-600">Reminder Time:</span>
                    <select
                      value={reminderTime}
                      onChange={(e) => setReminderTime(e.target.value)}
                      className="h-8 px-2.5 rounded-lg bg-gray-100 border border-gray-200 text-xs"
                    >
                      <option>10:00 AM</option>
                      <option>12:00 PM</option>
                      <option>04:00 PM</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={handleSubmit}
              className="h-9 px-5 rounded-lg bg-[#60337C] hover:bg-[#4D2666] text-white text-xs font-semibold"
            >
              Add Comment
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-5 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700"
            >
              Close
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlCommentsModal;
