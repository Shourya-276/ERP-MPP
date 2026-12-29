import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Download,
  Eye,
  Minus,
  Plus,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export interface DocumentDraft {
  id: string;
  label: string;
  documentNumber: string;
  isCustom: boolean;
  fileName: string | null;
  fileUrl?: string | null;
  /** When set, renders a dropdown under the Document Name label to select the specific subtype. */
  options?: string[];
  selectedOption?: string;
}

interface UploadDocumentsSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  documents: DocumentDraft[];
  onAddLegalDocument: () => void;
  onUpdateDocumentLabel: (id: string, label: string) => void;
  onUpdateDocumentOption: (id: string, selectedOption: string) => void;
  onUpdateDocumentNumber: (id: string, documentNumber: string) => void;
  onSelectFile: (id: string, file: File | null) => void;
  onViewFile: (doc: DocumentDraft) => void;
  onDownloadFile: (doc: DocumentDraft) => void;
  onPrintFile: (doc: DocumentDraft) => void;
  onRemoveFile: (id: string) => void;
  onRemoveRow?: (id: string) => void;
  onSaveChanges?: () => void;
  onCancel?: () => void;
}

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

const iconButtonClass =
  'p-1.5 rounded-md text-gray-700 hover:bg-gray-100 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors';

const UploadDocumentsSection = ({
  isOpen,
  onToggle,
  documents,
  onAddLegalDocument,
  onUpdateDocumentLabel,
  onUpdateDocumentOption,
  onUpdateDocumentNumber,
  onSelectFile,
  onViewFile,
  onDownloadFile,
  onPrintFile,
  onRemoveFile,
  onRemoveRow,
}: UploadDocumentsSectionProps) => {
  const [pendingDelete, setPendingDelete] = useState<{
    doc: DocumentDraft;
    deleteRow: boolean;
  } | null>(null);
  const [customOptionsByDocId, setCustomOptionsByDocId] = useState<
    Record<string, string[]>
  >({});
  const [customDraftByDocId, setCustomDraftByDocId] = useState<
    Record<string, string>
  >({});

  const handleSaveCustomOption = (doc: DocumentDraft) => {
    const trimmed = (customDraftByDocId[doc.id] ?? '').trim();
    if (!trimmed) return;

    const baseOptions = doc.options ?? [];
    const customOptions = customOptionsByDocId[doc.id] ?? [];
    const allOptions = [...baseOptions, ...customOptions];
    const existing = allOptions.find(
      (opt) => opt.toLowerCase() === trimmed.toLowerCase()
    );
    const resolved = existing ?? trimmed;

    if (!existing) {
      setCustomOptionsByDocId((prev) => ({
        ...prev,
        [doc.id]: [...(prev[doc.id] ?? []), trimmed],
      }));
    }

    onUpdateDocumentOption(doc.id, resolved);
    setCustomDraftByDocId((prev) => ({ ...prev, [doc.id]: '' }));
    toast.info(`Preview only — "${resolved}" saved locally.`);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    if (pendingDelete.deleteRow && onRemoveRow) {
      onRemoveRow(pendingDelete.doc.id);
    } else {
      onRemoveFile(pendingDelete.doc.id);
    }
    setPendingDelete(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#60337C]">B. Compliance</span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#60337C]" />
        ) : (
          <Plus className="w-4 h-4 text-[#60337C]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[780px]">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                  <th className="py-2.5 pr-4 w-48">Document Name</th>
                  <th className="py-2.5 px-3 w-64">Number / Details</th>
                  <th className="py-2.5 px-3 w-40 text-center">Upload</th>
                  <th className="py-2.5 pl-3 w-44 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.map((doc) => {
                  const hasFile = Boolean(doc.fileName);
                  const displayName =
                    doc.options && doc.selectedOption
                      ? doc.selectedOption
                      : doc.label || 'document';
                  const canDelete = hasFile || (doc.isCustom && Boolean(onRemoveRow));

                  return (
                    <tr key={doc.id}>
                      <td className="py-3.5 pr-4">
                        {doc.isCustom ? (
                          <input
                            type="text"
                            placeholder="Enter document name"
                            value={doc.label}
                            onChange={(e) =>
                              onUpdateDocumentLabel(doc.id, e.target.value)
                            }
                            className={inputClass}
                          />
                        ) : doc.options ? (
                          <div className="space-y-1.5">
                            <span className="block text-xs font-medium text-gray-800">
                              {doc.label}
                            </span>
                            <select
                              aria-label={doc.label}
                              value={doc.selectedOption ?? doc.options[0] ?? ''}
                              onChange={(e) => {
                                const nextVal = e.target.value;
                                onUpdateDocumentOption(doc.id, nextVal);
                                if (nextVal !== 'Other') {
                                  setCustomDraftByDocId((prev) => ({
                                    ...prev,
                                    [doc.id]: '',
                                  }));
                                }
                              }}
                              className={inputClass}
                            >
                              {[
                                ...doc.options,
                                ...(customOptionsByDocId[doc.id] ?? []),
                              ].map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                              <option value="Other">Other</option>
                            </select>

                            {doc.selectedOption === 'Other' && (
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  aria-label={`Custom ${doc.label}`}
                                  placeholder="Enter manually"
                                  value={customDraftByDocId[doc.id] ?? ''}
                                  onChange={(e) =>
                                    setCustomDraftByDocId((prev) => ({
                                      ...prev,
                                      [doc.id]: e.target.value,
                                    }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleSaveCustomOption(doc);
                                    }
                                  }}
                                  className={inputClass}
                                />
                                <button
                                  type="button"
                                  disabled={
                                    !(customDraftByDocId[doc.id] ?? '').trim()
                                  }
                                  onClick={() => handleSaveCustomOption(doc)}
                                  className="inline-flex items-center gap-1 h-9 px-2.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#4A1D59] disabled:opacity-40 shrink-0 transition-colors"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Save</span>
                                </button>
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs font-medium text-gray-800">
                            {doc.label}
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-3">
                        <input
                          type="text"
                          aria-label={`${displayName} number or details`}
                          placeholder={`Enter ${displayName} number`}
                          value={doc.documentNumber}
                          onChange={(e) =>
                            onUpdateDocumentNumber(doc.id, e.target.value)
                          }
                          className={inputClass}
                        />
                      </td>

                      <td className="py-3.5 px-3">
                        <div className="flex items-center justify-center gap-2">
                          <label
                            title={doc.fileName ?? `Upload ${displayName}`}
                            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E2D2F0] bg-[#FAF7FD] text-xs font-semibold text-[#60337C] hover:bg-[#F3ECFB] cursor-pointer whitespace-nowrap"
                          >
                            {hasFile ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Upload className="w-3.5 h-3.5" />
                            )}
                            <span>{hasFile ? 'Replace' : 'Upload'}</span>
                            <input
                              type="file"
                              className="hidden"
                              onChange={(e) => {
                                onSelectFile(
                                  doc.id,
                                  e.target.files?.[0] ?? null
                                );
                                e.target.value = '';
                              }}
                            />
                          </label>
                        </div>
                        {doc.fileName && (
                          <p
                            title={doc.fileName}
                            className="mt-1 text-[10px] text-gray-500 text-center truncate max-w-[144px] mx-auto"
                          >
                            {doc.fileName}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 pl-3">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            disabled={!hasFile}
                            aria-label={`View ${displayName}`}
                            title={hasFile ? `View ${doc.fileName}` : 'No file uploaded'}
                            onClick={() => onViewFile(doc)}
                            className={iconButtonClass}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={!hasFile}
                            aria-label={`Download ${displayName}`}
                            title={
                              hasFile ? `Download ${doc.fileName}` : 'No file uploaded'
                            }
                            onClick={() => onDownloadFile(doc)}
                            className={iconButtonClass}
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={!hasFile}
                            aria-label={`Print ${displayName}`}
                            title={hasFile ? `Print ${doc.fileName}` : 'No file uploaded'}
                            onClick={() => onPrintFile(doc)}
                            className={iconButtonClass}
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={!canDelete}
                            aria-label={`Delete ${displayName}`}
                            title={
                              hasFile
                                ? `Delete ${doc.fileName}`
                                : doc.isCustom
                                  ? `Delete ${displayName} row`
                                  : 'No file uploaded'
                            }
                            onClick={() =>
                              setPendingDelete({
                                doc,
                                deleteRow: !hasFile && doc.isCustom,
                              })
                            }
                            className="p-1.5 rounded-md text-red-500 hover:bg-red-50 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={onAddLegalDocument}
            className="text-xs font-semibold text-[#60337C] hover:underline"
          >
            + Add Legal Document
          </button>
        </div>
      )}

      <AlertDialog
        open={Boolean(pendingDelete)}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Document</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{' '}
              <span className="font-semibold text-gray-900">
                {pendingDelete?.doc.fileName ||
                  pendingDelete?.doc.label ||
                  'this document'}
              </span>
              ? This will remove it from the current form.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UploadDocumentsSection;
