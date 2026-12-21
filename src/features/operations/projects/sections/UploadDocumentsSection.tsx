import { useState } from 'react';
import { Eye, Plus, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import type { ProjectDocumentRow } from '@/features/operations/projects/uploadDocumentsTypes';

interface UploadDocumentsSectionProps {
  documents: ProjectDocumentRow[];
  onChangeDocuments: (next: ProjectDocumentRow[]) => void;
}

function formatTodayDate(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

const UploadDocumentsSection = ({
  documents,
  onChangeDocuments,
}: UploadDocumentsSectionProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocFileName, setNewDocFileName] = useState<string | null>(null);
  const [newDocFileUrl, setNewDocFileUrl] = useState<string | null>(null);

  const resetDraft = (revokeUrl: boolean) => {
    if (revokeUrl && newDocFileUrl) {
      URL.revokeObjectURL(newDocFileUrl);
    }
    setNewDocName('');
    setNewDocFileName(null);
    setNewDocFileUrl(null);
    setIsAdding(false);
  };

  const handleDraftFileChange = (file: File | null) => {
    if (newDocFileUrl) {
      URL.revokeObjectURL(newDocFileUrl);
    }
    if (!file) {
      setNewDocFileName(null);
      setNewDocFileUrl(null);
      return;
    }
    setNewDocFileName(file.name);
    setNewDocFileUrl(URL.createObjectURL(file));
  };

  const handleViewDocument = (doc: ProjectDocumentRow) => {
    if (doc.fileUrl) {
      window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info(
      doc.fileName
        ? `Selected local file: ${doc.fileName}`
        : `No local file attached yet for ${doc.name}.`
    );
  };

  const handleDeleteDocument = (doc: ProjectDocumentRow) => {
    if (doc.fileUrl) {
      URL.revokeObjectURL(doc.fileUrl);
    }
    onChangeDocuments(documents.filter((item) => item.id !== doc.id));
  };

  const handleSaveNewDocument = () => {
    if (!newDocName.trim()) return;
    onChangeDocuments([
      ...documents,
      {
        id: `doc-${Date.now()}`,
        name: newDocName.trim(),
        fileName: newDocFileName,
        fileUrl: newDocFileUrl,
        uploadDate: newDocFileName ? formatTodayDate() : '-',
      },
    ]);
    resetDraft(false);
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[540px]">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
              <th className="py-2.5 pr-3">Document Name</th>
              <th className="py-2.5 px-3 text-center">Upload</th>
              <th className="py-2.5 pl-3 text-right">Upload Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td className="py-3 pr-3 font-medium text-gray-800">
                  {doc.name}
                  {doc.required && (
                    <span className="text-red-500 ml-0.5">*</span>
                  )}
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      aria-label={`View ${doc.name}`}
                      title={doc.fileName ?? `View ${doc.name}`}
                      onClick={() => handleViewDocument(doc)}
                      className="p-1 rounded text-gray-700 hover:bg-gray-100"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${doc.name}`}
                      title={`Delete ${doc.name}`}
                      onClick={() => handleDeleteDocument(doc)}
                      className="p-1 rounded text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td className="py-3 pl-3 text-right text-gray-600">
                  {doc.uploadDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdding ? (
        <div className="rounded-xl border border-gray-200 bg-slate-50/70 p-4 flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-semibold text-gray-700 mb-1">
              Name of Document
            </label>
            <input
              type="text"
              placeholder="Enter document name"
              value={newDocName}
              onChange={(e) => setNewDocName(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <label className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-purple-200 bg-[#FAF7FD] text-xs font-semibold text-[#60337C] hover:bg-[#F3ECFB] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span className="max-w-[140px] truncate">
              {newDocFileName || 'Upload'}
            </span>
            <input
              type="file"
              className="hidden"
              onChange={(e) =>
                handleDraftFileChange(e.target.files?.[0] ?? null)
              }
            />
          </label>

          <button
            type="button"
            disabled={!newDocName.trim()}
            onClick={handleSaveNewDocument}
            className="h-9 px-4 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] disabled:opacity-40"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => resetDraft(true)}
            className="h-9 px-4 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Upload Document</span>
        </button>
      )}
    </div>
  );
};

export default UploadDocumentsSection;
