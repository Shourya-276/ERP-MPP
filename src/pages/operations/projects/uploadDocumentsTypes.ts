export interface ProjectDocumentRow {
  id: string;
  name: string;
  required?: boolean;
  fileName: string | null;
  fileUrl?: string | null;
  uploadDate: string;
}

export const INITIAL_PROJECT_DOCUMENTS: ProjectDocumentRow[] = [
  {
    id: 'doc-rera',
    name: 'RERA Certificate',
    required: true,
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
  {
    id: 'doc-cc',
    name: 'Commencement Certificate',
    required: true,
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
  {
    id: 'doc-agreement-draft',
    name: 'Agreement Draft Form',
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
  {
    id: 'doc-developer-agreement',
    name: 'Developer Agreement',
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
  {
    id: 'doc-iod',
    name: 'IOD - Intimation of Disapproval',
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
  {
    id: 'doc-standard-agreement',
    name: 'Standard Agreement Draft',
    fileName: null,
    fileUrl: null,
    uploadDate: '-',
  },
];
