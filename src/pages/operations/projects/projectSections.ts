export interface ProjectSectionMeta {
  id: string;
  number: number;
  title: string;
  tabLabel: string;
}

export const PROJECT_SECTIONS: ProjectSectionMeta[] = [
  { id: 'basic-info', number: 1, title: 'Project Basic Information', tabLabel: 'Project Basic Info' },
  { id: 'rera-details', number: 2, title: 'RERA Details', tabLabel: 'RERA Details' },
  { id: 'scale-structure', number: 3, title: 'Project Scale & Structure', tabLabel: 'Scale & Structure' },
  { id: 'parking-amenities', number: 4, title: 'Parking & Amenities', tabLabel: 'Parking & Amenities' },
  { id: 'construction-status', number: 5, title: 'Construction Status', tabLabel: 'Construction Status' },
  { id: 'project-financials', number: 6, title: 'Project Financials', tabLabel: 'Project Financials' },
  { id: 'inventory', number: 7, title: 'Inventory', tabLabel: 'Inventory' },
  { id: 'cost-sheet', number: 8, title: 'Cost Sheet', tabLabel: 'Cost Sheet' },
  { id: 'booking-form', number: 9, title: 'Booking Form', tabLabel: 'Booking Form' },
  { id: 'upload-documents', number: 10, title: 'Upload Documents', tabLabel: 'Upload Documents' },
];

export function getAdjacentSectionIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  total: number = PROJECT_SECTIONS.length
): number {
  if (direction === 'prev') {
    return Math.max(0, currentIndex - 1);
  }
  return Math.min(total - 1, currentIndex + 1);
}
