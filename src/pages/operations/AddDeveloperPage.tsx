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
import DeveloperPocSection, {
  type DeveloperPocEntry,
} from '@/features/operations/developers/DeveloperPocSection';

const createId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const INITIAL_BASIC_FORM: BasicDetailsFormState = {
  orgName: '',
  developerDirectors: [{ id: 'dev-director-1', value: '' }],
  subOrganizations: [
    {
      id: 'sub-org-1',
      name: '',
      directors: [{ id: 'sub-org-1-dir-1', value: '' }],
    },
  ],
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
  {
    id: 'doc-company-type',
    label: 'Type of Company',
    options: ['Partnership', 'LLP', 'Private Limited'],
    selectedOption: 'Partnership',
    documentNumber: '',
    isCustom: false,
    fileName: null,
    fileUrl: null,
  },
  { id: 'doc-cin', label: 'CIN', documentNumber: '', isCustom: false, fileName: null, fileUrl: null },
  { id: 'doc-gst', label: 'GST', documentNumber: '', isCustom: false, fileName: null, fileUrl: null },
  { id: 'doc-pan', label: 'PAN Number', documentNumber: '', isCustom: false, fileName: null, fileUrl: null },
  { id: 'doc-developer-logo', label: 'Developer Logo', documentNumber: '', isCustom: false, fileName: null, fileUrl: null },
];

const INITIAL_POC_ENTRIES: DeveloperPocEntry[] = [
  {
    id: 'poc-1',
    department: '',
    customDepartment: '',
    executiveName: '',
    contactNumber: '',
    emailId: '',
  },
];

const AddDeveloperPage = () => {
  const navigate = useNavigate();
  const [openSections, setOpenSections] = useState({
    basic: false,
    projects: false,
    documents: false,
    poc: false,
  });
  const [basicForm, setBasicForm] =
    useState<BasicDetailsFormState>(INITIAL_BASIC_FORM);
  const [projects, setProjects] =
    useState<DeveloperProjectDraft[]>(INITIAL_PROJECTS);
  const [documents, setDocuments] =
    useState<DocumentDraft[]>(INITIAL_DOCUMENTS);
  const [pocEntries, setPocEntries] =
    useState<DeveloperPocEntry[]>(INITIAL_POC_ENTRIES);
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
    if (key === 'orgName') {
      setErrors((prev) => ({ ...prev, orgName: undefined }));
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

  const handleAddDeveloperDirector = () => {
    setBasicForm((prev) => ({
      ...prev,
      developerDirectors: [
        ...prev.developerDirectors,
        { id: createId(), value: '' },
      ],
    }));
  };

  const handleUpdateDeveloperDirector = (id: string, value: string) => {
    setBasicForm((prev) => ({
      ...prev,
      developerDirectors: prev.developerDirectors.map((row) =>
        row.id === id ? { ...row, value } : row
      ),
    }));
    setErrors((prev) => ({ ...prev, directorName: undefined }));
  };

  const handleRemoveDeveloperDirector = (id: string) => {
    setBasicForm((prev) => ({
      ...prev,
      developerDirectors:
        prev.developerDirectors.length > 1
          ? prev.developerDirectors.filter((row) => row.id !== id)
          : prev.developerDirectors,
    }));
  };

  const handleAddSubOrganization = () => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations: [
        ...prev.subOrganizations,
        {
          id: createId(),
          name: '',
          directors: [{ id: createId(), value: '' }],
        },
      ],
    }));
  };

  const handleUpdateSubOrgName = (subOrgId: string, value: string) => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations: prev.subOrganizations.map((subOrg) =>
        subOrg.id === subOrgId ? { ...subOrg, name: value } : subOrg
      ),
    }));
  };

  const handleRemoveSubOrganization = (subOrgId: string) => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations:
        prev.subOrganizations.length > 1
          ? prev.subOrganizations.filter((subOrg) => subOrg.id !== subOrgId)
          : prev.subOrganizations,
    }));
  };

  const handleAddSubOrgDirector = (subOrgId: string) => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations: prev.subOrganizations.map((subOrg) =>
        subOrg.id === subOrgId
          ? {
              ...subOrg,
              directors: [...subOrg.directors, { id: createId(), value: '' }],
            }
          : subOrg
      ),
    }));
  };

  const handleUpdateSubOrgDirector = (
    subOrgId: string,
    directorId: string,
    value: string
  ) => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations: prev.subOrganizations.map((subOrg) =>
        subOrg.id === subOrgId
          ? {
              ...subOrg,
              directors: subOrg.directors.map((director) =>
                director.id === directorId ? { ...director, value } : director
              ),
            }
          : subOrg
      ),
    }));
  };

  const handleRemoveSubOrgDirector = (subOrgId: string, directorId: string) => {
    setBasicForm((prev) => ({
      ...prev,
      subOrganizations: prev.subOrganizations.map((subOrg) =>
        subOrg.id === subOrgId && subOrg.directors.length > 1
          ? {
              ...subOrg,
              directors: subOrg.directors.filter(
                (director) => director.id !== directorId
              ),
            }
          : subOrg
      ),
    }));
  };

  const handleAddTextRow = (key: 'alternateEmails') => {
    setBasicForm((prev) => ({
      ...prev,
      [key]: [...prev[key], { id: createId(), value: '' }],
    }));
  };

  const handleUpdateTextRow = (
    key: 'alternateEmails',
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
      {
        id: createId(),
        label: '',
        documentNumber: '',
        isCustom: true,
        fileName: null,
        fileUrl: null,
      },
    ]);
  };

  const handleDownloadDocument = (doc: DocumentDraft) => {
    if (!doc.fileUrl || !doc.fileName) {
      toast.info('No local file available to download.');
      return;
    }
    const anchor = document.createElement('a');
    anchor.href = doc.fileUrl;
    anchor.download = doc.fileName;
    anchor.click();
  };

  const handlePrintDocument = (doc: DocumentDraft) => {
    if (!doc.fileUrl) {
      toast.info('No local file available to print.');
      return;
    }
    const printWindow = window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
    if (printWindow) {
      printWindow.addEventListener('load', () => {
        printWindow.focus();
        printWindow.print();
      });
    }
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
    if (!basicForm.developerDirectors.some((d) => d.value.trim())) {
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
          onAddDeveloperDirector={handleAddDeveloperDirector}
          onUpdateDeveloperDirector={handleUpdateDeveloperDirector}
          onRemoveDeveloperDirector={handleRemoveDeveloperDirector}
          onAddSubOrganization={handleAddSubOrganization}
          onUpdateSubOrgName={handleUpdateSubOrgName}
          onRemoveSubOrganization={handleRemoveSubOrganization}
          onAddSubOrgDirector={handleAddSubOrgDirector}
          onUpdateSubOrgDirector={handleUpdateSubOrgDirector}
          onRemoveSubOrgDirector={handleRemoveSubOrgDirector}
          onAddTextRow={handleAddTextRow}
          onUpdateTextRow={handleUpdateTextRow}
          errors={errors}
          orgNameRef={orgNameRef}
          directorNameRef={directorNameRef}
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
          onUpdateDocumentOption={(id, selectedOption) =>
            setDocuments((prev) =>
              prev.map((d) => (d.id === id ? { ...d, selectedOption } : d))
            )
          }
          onUpdateDocumentNumber={(id, documentNumber) =>
            setDocuments((prev) =>
              prev.map((d) => (d.id === id ? { ...d, documentNumber } : d))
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
          onDownloadFile={handleDownloadDocument}
          onPrintFile={handlePrintDocument}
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

        <DeveloperPocSection
          isOpen={openSections.poc}
          onToggle={() =>
            setOpenSections((prev) => ({ ...prev, poc: !prev.poc }))
          }
          entries={pocEntries}
          onAddEntry={() =>
            setPocEntries((prev) => [
              ...prev,
              {
                id: createId(),
                department: '',
                customDepartment: '',
                executiveName: '',
                contactNumber: '',
                emailId: '',
              },
            ])
          }
          onUpdateEntry={(id, key, value) =>
            setPocEntries((prev) =>
              prev.map((entry) =>
                entry.id === id ? { ...entry, [key]: value } : entry
              )
            )
          }
          onRemoveEntry={(id) =>
            setPocEntries((prev) =>
              prev.length > 1 ? prev.filter((entry) => entry.id !== id) : prev
            )
          }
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
