import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';

interface BookingDeclarationTabProps {
  mandatory: boolean;
  content: string;
  previewChecked: boolean;
  onChangeMandatory: (checked: boolean) => void;
  onChangeContent: (content: string) => void;
  onChangePreviewChecked: (checked: boolean) => void;
}

const BookingDeclarationTab = ({
  mandatory,
  content,
  previewChecked,
  onChangeMandatory,
  onChangeContent,
  onChangePreviewChecked,
}: BookingDeclarationTabProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-gray-800">
            Declaration Mandatory Before Submit
          </p>
          <p className="text-[11px] text-gray-500">
            User must check declaration box to proceed
          </p>
        </div>
        <Switch checked={mandatory} onCheckedChange={onChangeMandatory} />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          Declaration Content
        </label>
        <textarea
          rows={4}
          placeholder="Enter text here"
          value={content}
          onChange={(e) => onChangeContent(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-200 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
        />
      </div>

      <div className="rounded-lg bg-[#FAF7FD] border border-purple-100 p-3 space-y-1">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={previewChecked}
            onChange={(e) => onChangePreviewChecked(e.target.checked)}
            className="rounded border-gray-300"
          />
          <span>Preview Checkbox Field</span>
        </label>
        <p className="text-[11px] text-[#4A1D59] pl-6">
          &ldquo;I agree to the terms and conditions&rdquo;
        </p>
      </div>

      <div>
        <button
          type="button"
          onClick={() =>
            toast.info('Preview only — declaration content was not saved.')
          }
          className="px-4 py-2 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#60337C]"
        >
          Save Declaration Content
        </button>
      </div>
    </div>
  );
};

export default BookingDeclarationTab;
