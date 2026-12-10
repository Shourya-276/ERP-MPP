import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PROJECT_SECTIONS } from './projectSections';

interface ProjectStepLayoutProps {
  activeIndex: number;
  onSelectSection: (index: number) => void;
  onBackToCoreConfig: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDiscard: () => void;
  onSaveDraft: () => void;
  onSubmit: () => void;
  children: ReactNode;
}

const ProjectStepLayout = ({
  activeIndex,
  onSelectSection,
  onBackToCoreConfig,
  onPrev,
  onNext,
  onDiscard,
  onSaveDraft,
  onSubmit,
  children,
}: ProjectStepLayoutProps) => {
  const currentSection = PROJECT_SECTIONS[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === PROJECT_SECTIONS.length - 1;

  return (
    <div className="space-y-4">
      <div className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onDiscard}
          className="hover:text-[#60337C] transition-colors"
        >
          Projects
        </button>
        <span>&gt;</span>
        <button
          type="button"
          onClick={onBackToCoreConfig}
          className="hover:text-[#60337C] transition-colors"
        >
          Add Project
        </button>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">
          {currentSection.title}
        </span>
      </div>

      <div className="bg-[#EAE1F0] rounded-2xl px-1 py-2 overflow-x-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {PROJECT_SECTIONS.map((section, index) => (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelectSection(index)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors',
                index === activeIndex
                  ? 'bg-[#60337C] text-white shadow-2xs'
                  : 'text-[#60337C] hover:bg-white/60'
              )}
            >
              {section.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-2xs overflow-hidden">
        <div className="px-5 py-3.5 bg-[#EFF6FF] border-b border-[#E5E7EB]">
          <h1 className="text-sm font-bold text-[#1E3A8A]">
            {currentSection.number}. {currentSection.title}
          </h1>
        </div>

        <div className="p-5 space-y-6">
          {children}

          <div className="pt-2 flex items-center justify-between border-t border-gray-100">
            <button
              type="button"
              disabled={isFirst}
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={isLast}
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label="Section progress">
            {PROJECT_SECTIONS.map((section, index) => (
              <span
                key={section.id}
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  index === activeIndex
                    ? 'w-4 bg-[#16A34A]'
                    : 'w-2 bg-gray-200'
                )}
              />
            ))}
          </div>
          <div className="text-xs">
            <span className="font-bold text-gray-800">0 of 10 sections saved</span>
            <span className="block text-[10px] text-gray-400">
              Step {activeIndex + 1} of {PROJECT_SECTIONS.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={onDiscard}
            className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSaveDraft}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save as Draft</span>
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="px-4 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
          >
            Submit Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectStepLayout;
