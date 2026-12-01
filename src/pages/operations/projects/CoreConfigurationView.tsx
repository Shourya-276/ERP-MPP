import { Plus } from 'lucide-react';
import { PROJECT_SECTIONS } from './projectSections';

interface CoreConfigurationViewProps {
  onSelectSection: (index: number) => void;
  onCancel: () => void;
  onSaveChanges: () => void;
}

const CoreConfigurationView = ({
  onSelectSection,
  onCancel,
  onSaveChanges,
}: CoreConfigurationViewProps) => {
  return (
    <div className="space-y-5">
      <div className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onCancel}
          className="hover:text-[#371D45] transition-colors"
        >
          Projects
        </button>
        <span>&gt;</span>
        <span className="text-[#371D45] font-semibold">Add Project</span>
      </div>

      <h1 className="text-xl font-extrabold text-[#1a1a1a]">
        Projects - Core Configuration
      </h1>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs p-5 space-y-3">
        {PROJECT_SECTIONS.map((section, index) => (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelectSection(index)}
            className="w-full px-5 py-3.5 rounded-xl border border-purple-100 bg-[#FAF7FD] hover:bg-[#F3ECFB] flex items-center justify-between text-left transition-colors"
          >
            <span className="text-sm font-bold text-[#4A1D59]">
              {section.number}. {section.title}
            </span>
            <Plus className="w-4 h-4 text-[#4A1D59] shrink-0" />
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 px-5 py-3.5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSaveChanges}
          className="px-4 py-2 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#371D45]"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default CoreConfigurationView;
