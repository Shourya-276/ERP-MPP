import { FileText } from 'lucide-react';
import type { DocumentTemplateItem } from '@/features/operations/masters/mastersTypes';
import PurpleSwitch from './PurpleSwitch';

interface DocumentTemplatesCardProps {
  templates: DocumentTemplateItem[];
  onToggleExpiryTracking: (id: string) => void;
  onToggleMandatory: (id: string) => void;
  onSelectTemplateFile: (id: string, fileName: string) => void;
}

const DocumentTemplatesCard = ({
  templates,
  onToggleExpiryTracking,
  onToggleMandatory,
  onSelectTemplateFile,
}: DocumentTemplatesCardProps) => {
  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-gray-900">
            Document Templates
          </h2>
          <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 text-[10px] font-semibold">
            Audit Sensitive
          </span>
        </div>
        <p className="text-[11px] text-gray-500 mt-0.5">
          Used across Developer Profile &amp; Project setup
        </p>
      </div>

      <div className="space-y-2.5">
        {templates.map((template) => (
          <div
            key={template.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border border-gray-200/80 bg-white"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FileText className="w-4 h-4 text-gray-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gray-800 truncate">
                  {template.name}
                </p>
                {template.templateFileName && (
                  <p className="text-[10px] text-[#60337C] truncate">
                    Selected: {template.templateFileName}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 font-medium">
                  Expiry Tracking
                </span>
                <PurpleSwitch
                  checked={template.expiryTracking}
                  onChange={() => onToggleExpiryTracking(template.id)}
                  ariaLabel={`Toggle expiry tracking for ${template.name}`}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500 font-medium">
                  Mandatory
                </span>
                <PurpleSwitch
                  checked={template.mandatory}
                  onChange={() => onToggleMandatory(template.id)}
                  ariaLabel={`Toggle mandatory for ${template.name}`}
                />
              </div>

              <label className="inline-flex items-center h-8 px-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-semibold text-gray-700 cursor-pointer transition-colors">
                <span>Upload Template</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      onSelectTemplateFile(template.id, file.name);
                    }
                  }}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DocumentTemplatesCard;
