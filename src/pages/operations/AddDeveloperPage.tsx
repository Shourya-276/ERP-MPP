import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import BasicDetailsSection, {
  type BasicDetailsFormState,
} from '@/features/operations/developers/BasicDetailsSection';
import DeveloperProjectsSection, {
  type DeveloperProjectDraft,
} from '@/features/operations/developers/DeveloperProjectsSection';
import UploadDocumentsSection, {
  type DocumentDraft,
} from '@/features/operations/developers/UploadDocumentsSection';

const createId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const INITIAL_BASIC_FORM: BasicDetailsFormState = {
  orgName: '',
  directorName: '',
  subOrganizations: [{ id: 'sub-org-1', value: '' }],
  directors: [{ id: 'director-1', value: '' }],
  headOfficeAddress: '',
  headLocation: '',
  headSublocation: '',
  headPincode: '',
  sameAsHeadOffice: false,
  corporateAddress: '',
  corporateLocation: '',
  corporateSublocation: '',
  corporatePincode: '',
  email: '',
  alternateEmails: [],
  contactNo: '',
  alternateContactNo: '',
};

const INITIAL_PROJECTS: DeveloperProjectDraft[] = [
  {
    id: 'proj-1',
    projectName: '',
    category: '',
    location: '',
    coordinates: '',
    pincode: '',
    status: '',
  },
];

const INITIAL_DOCUMENTS: DocumentDraft[] = [
  { id: 'doc-logo', label: 'Company Logo', isCustom: false, fileName: null, fileUrl: null },
  { id: 'doc-gst', label: 'GST Certificate', isCustom: false, fileName: null, fileUrl: null },
];

const AddDeveloperPage = () => {
  const navigate = useNavigate();
  const [openSections, setOpenSections] = useState({
    basic: false,
    projects: false,
    documents: false,
  });
  const [basicForm, setBasicForm] =
    useState<BasicDetailsFormState>(INITIAL_BASIC_FORM);
  const [projects, setProjects] =
    useState<DeveloperProjectDraft[]>(INITIAL_PROJECTS);
  const [documents, setDocuments] =
    useState<DocumentDraft[]>(INITIAL_DOCUMENTS);
  const [errors, setErrors] = useState<{
    orgName?: string;
    directorName?: string;
  }>({});

  const orgNameRef = useRef<HTMLInputElement>(null);
  const directorNameRef = useRef<HTMLInputElement>(null);

  const handleFieldChange = <K extends keyof BasicDetailsFormState>(
    key: K,
    value: BasicDetailsFormState[K]
  ) => {
    setBasicForm((prev) => {
      const next = { ...prev, [key]: value };
      if (prev.sameAsHeadOffice) {
        if (key === 'headOfficeAddress') next.corporateAddress = String(value);
        if (key === 'headLocation') next.corporateLocation = String(value);
        if (key === 'headSublocation') next.corporateSublocation = String(value);
        if (key === 'headPincode') next.corporatePincode = String(value);
      }
      return next;
    });
    if (key === 'orgName' || key === 'directorName') {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleToggleSameAsHeadOffice = (checked: boolean) => {
    setBasicForm((prev) => ({
      ...prev,
      sameAsHeadOffice: checked,
      corporateAddress: checked ? prev.headOfficeAddress : prev.corporateAddress,
      corporateLocation: checked ? prev.headLocation : prev.corporateLocation,
      corporateSublocation: checked
        ? prev.headSublocation
        : prev.corporateSublocation,
      corporatePincode: checked ? prev.headPincode : prev.corporatePincode,
    }));
  };

  const handleAddTextRow = (
    key: 'subOrganizations' | 'directors' | 'alternateEmails'
  ) => {
    setBasicForm((prev) => ({
      ...prev,
      [key]: [...prev[key], { id: createId(), value: '' }],
    }));
  };

  const handleUpdateTextRow = (
    key: 'subOrganizations' | 'directors' | 'alternateEmails',
    id: string,
    value: string
  ) => {
    setBasicForm((prev) => ({
      ...prev,
      [key]: prev[key].map((row) => (row.id === id ? { ...row, value } : row)),
    }));
  };

  const handleAddProject = () => {
    setProjects((prev) => [
      ...prev,
      {
        id: createId(),
        projectName: '',
        category: '',
        location: '',
        coordinates: '',
        pincode: '',
        status: '',
      },
    ]);
  };

  const handleUpdateProject = (
    id: string,
    key: keyof Omit<DeveloperProjectDraft, 'id'>,
    value: string
  ) => {
    setProjects((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [key]: value } : row))
    );
  };

  const handleAddLegalDocument = () => {
    setDocuments((prev) => [
      ...prev,
      { id: createId(), label: '', isCustom: true, fileName: null, fileUrl: null },
    ]);
  };

  const handleSaveChanges = () => {
    toast.info('Preview only — changes are not saved.');
  };

  const handleCancel = () => {
    navigate('/operations/developers');
  };

  const handleSendForApproval = () => {
    const nextErrors: { orgName?: string; directorName?: string } = {};
    if (!basicForm.orgName.trim()) {
      nextErrors.orgName = 'Developer/Org. Name is required.';
    }
    if (!basicForm.directorName.trim()) {
      nextErrors.directorName = 'Developer/Director Name is required.';
    }

    if (nextErrors.orgName || nextErrors.directorName) {
      setErrors(nextErrors);
      setOpenSections((prev) => ({ ...prev, basic: true }));
      requestAnimationFrame(() => {
        if (nextErrors.orgName) {
          orgNameRef.current?.focus();
        } else {
          directorNameRef.current?.focus();
        }
      });
      return;
    }

    toast.info('Preview only — changes are not saved.');
  };

  return (
    <OperationsLayout>
      <div className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleCancel}
          className="hover:text-[#60337C] transition-colors"
        >
          Developers
        </button>
        <span>&gt;</span>
        <span className="text-[#60337C] font-semibold">Add Developer</span>
      </div>

      <h1 className="text-xl font-extrabold text-[#1a1a1a]">Developer Profile</h1>

      <div className="space-y-4">
        <BasicDetailsSection
          isOpen={openSections.basic}
          onToggle={() =>
            setOpenSections((prev) => ({ ...prev, basic: !prev.basic }))
          }
          form={basicForm}
          onChangeField={handleFieldChange}
          onToggleSameAsHeadOffice={handleToggleSameAsHeadOffice}
          onAddTextRow={handleAddTextRow}
          onUpdateTextRow={handleUpdateTextRow}
          errors={errors}
          orgNameRef={orgNameRef}
          directorNameRef={directorNameRef}
          onSaveChanges={handleSaveChanges}
          onCancel={handleCancel}
        />

        <DeveloperProjectsSection
          isOpen={openSections.projects}
          onToggle={() =>
            setOpenSections((prev) => ({ ...prev, projects: !prev.projects }))
          }
          projects={projects}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          onSaveChanges={handleSaveChanges}
          onCancel={handleCancel}
        />

        <UploadDocumentsSection
          isOpen={openSections.documents}
          onToggle={() =>
            setOpenSections((prev) => ({ ...prev, documents: !prev.documents }))
          }
          documents={documents}
          onAddLegalDocument={handleAddLegalDocument}
          onUpdateDocumentLabel={(id, label) =>
            setDocuments((prev) =>
              prev.map((d) => (d.id === id ? { ...d, label } : d))
            )
          }
          onSelectFile={(id, file) =>
            setDocuments((prev) =>
              prev.map((d) => {
                if (d.id !== id) return d;
                if (d.fileUrl) {
                  URL.revokeObjectURL(d.fileUrl);
                }
                return {
                  ...d,
                  fileName: file ? file.name : null,
                  fileUrl: file ? URL.createObjectURL(file) : null,
                };
              })
            )
          }
          onViewFile={(doc) => {
            if (doc.fileUrl) {
              window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
              return;
            }
            toast.info(`Selected local file: ${doc.fileName ?? 'None'}`);
          }}
          onRemoveFile={(id) =>
            setDocuments((prev) =>
              prev.map((d) => {
                if (d.id !== id) return d;
                if (d.fileUrl) {
                  URL.revokeObjectURL(d.fileUrl);
                }
                return { ...d, fileName: null, fileUrl: null };
              })
            )
          }
          onRemoveRow={(id) =>
            setDocuments((prev) => {
              const target = prev.find((d) => d.id === id);
              if (target?.fileUrl) {
                URL.revokeObjectURL(target.fileUrl);
              }
              return prev.filter((d) => d.id !== id);
            })
          }
          onSaveChanges={handleSaveChanges}
          onCancel={handleCancel}
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 px-5 py-3.5 flex justify-end gap-2">
        <button
          type="button"
          onClick={handleCancel}
          className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSendForApproval}
          className="px-4 py-2 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
        >
          Send For Approval
        </button>
      </div>
    </OperationsLayout>
  );
};

export default AddDeveloperPage;
