import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { PortalBasePath } from '@/features/auth/utils/roleRouting';
import type { PreviewLead } from '@/features/sales/lead-preview/leadPreviewConfig';

export interface PreviewActionMeta {
  editId: string;
  displayName: string;
  phone: string;
}

interface UsePreSalesPreviewActionsOptions<T> {
  records: T[];
  toPreview: (record: T) => PreviewLead;
  getMeta: (record: T) => PreviewActionMeta;
  restoreFromLocationState?: boolean;
  basePath?: PortalBasePath;
}

export function usePreSalesPreviewActions<T>({
  records,
  toPreview,
  getMeta,
  restoreFromLocationState = false,
  basePath = '/presales',
}: UsePreSalesPreviewActionsOptions<T>) {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedLead, setSelectedLead] = useState<PreviewLead | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState('Overview');
  const [openChatView, setOpenChatView] = useState(false);

  const toPreviewRef = useRef(toPreview);
  toPreviewRef.current = toPreview;
  const getMetaRef = useRef(getMeta);
  getMetaRef.current = getMeta;

  useEffect(() => {
    if (!restoreFromLocationState) return;
    const state = location.state as { openPreviewId?: string } | null;
    if (!state?.openPreviewId) return;

    const match =
      records.find((item) => getMetaRef.current(item).editId === state.openPreviewId) ??
      records[0];
    if (match) {
      setSelectedLead(toPreviewRef.current(match));
      setPreviewTab('Overview');
      setOpenChatView(false);
      setIsPreviewOpen(true);
    }
    window.history.replaceState({}, '');
  }, [restoreFromLocationState, location.state, records]);

  const openOverview = (record: T) => {
    setSelectedLead(toPreviewRef.current(record));
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };

  const handleAction = (action: string, record: T) => {
    const meta = getMetaRef.current(record);
    if (action === 'Edit') {
      navigate(`${basePath}/leads/edit/${meta.editId}`);
      return;
    }
    setSelectedLead(toPreviewRef.current(record));
    if (action === 'Call') {
      toast.info(`Calling ${meta.displayName} (${meta.phone})`);
      return;
    }
    setPreviewTab(action === 'Notes' || action === 'History' ? action : 'Overview');
    setOpenChatView(action === 'WhatsApp');
    setIsPreviewOpen(true);
  };

  const closePreview = () => {
    setIsPreviewOpen(false);
    setPreviewTab('Overview');
    setOpenChatView(false);
  };

  return {
    selectedLead,
    isPreviewOpen,
    previewTab,
    openChatView,
    openOverview,
    handleAction,
    closePreview,
  };
}
