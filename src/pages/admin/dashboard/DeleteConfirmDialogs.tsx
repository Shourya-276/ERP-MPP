import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

interface DeleteConfirmDialogsProps {
    deleteConfirmId: string | null;
    isDeleteDialogOpen: boolean;
    onDeleteDialogOpenChange: (open: boolean) => void;
    onConfirmDeleteLead: () => void;
    leadsCount: number;
    isDeleteAllLeadsOpen: boolean;
    onDeleteAllLeadsOpenChange: (open: boolean) => void;
    onConfirmDeleteAllLeads: () => void;
    cpsCount: number;
    isDeleteAllCpsOpen: boolean;
    onDeleteAllCpsOpenChange: (open: boolean) => void;
    onConfirmDeleteAllCps: () => void;
    isBulkDeleting: boolean;
}

const DeleteConfirmDialogs = ({
    deleteConfirmId,
    isDeleteDialogOpen,
    onDeleteDialogOpenChange,
    onConfirmDeleteLead,
    leadsCount,
    isDeleteAllLeadsOpen,
    onDeleteAllLeadsOpenChange,
    onConfirmDeleteAllLeads,
    cpsCount,
    isDeleteAllCpsOpen,
    onDeleteAllCpsOpenChange,
    onConfirmDeleteAllCps,
    isBulkDeleting,
}: DeleteConfirmDialogsProps) => {
    return (
        <>
            {/* Delete Single Lead Confirmation Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={onDeleteDialogOpenChange}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Confirm Deletion</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete lead <span className="font-bold text-slate-900">{deleteConfirmId}</span>?
                            This action cannot be undone and will remove all associated feedback and interactions.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex sm:justify-end gap-2 mt-4">
                        <Button variant="outline" onClick={() => onDeleteDialogOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={onConfirmDeleteLead}>
                            Delete Lead
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete All Leads Confirmation Dialog */}
            <Dialog open={isDeleteAllLeadsOpen} onOpenChange={onDeleteAllLeadsOpenChange}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-red-600 flex items-center gap-2">
                            <Trash2 className="h-5 w-5" />
                            Delete All Leads
                        </DialogTitle>
                        <DialogDescription className="pt-2 text-slate-600">
                            Are you sure you want to permanently delete <span className="font-bold text-slate-900">all {leadsCount} leads</span> from the database?
                            <br /><br />
                            <span className="text-red-600 font-semibold">Warning:</span> This action is permanent, cannot be undone, and will erase all associated feedback, visit logs, and interactions.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex sm:justify-end gap-2 mt-4">
                        <Button variant="outline" onClick={() => onDeleteAllLeadsOpenChange(false)} disabled={isBulkDeleting}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={onConfirmDeleteAllLeads} disabled={isBulkDeleting}>
                            {isBulkDeleting ? 'Deleting...' : 'Yes, Delete All Leads'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete All Channel Partners Confirmation Dialog */}
            <Dialog open={isDeleteAllCpsOpen} onOpenChange={onDeleteAllCpsOpenChange}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-red-600 flex items-center gap-2">
                            <Trash2 className="h-5 w-5" />
                            Delete All Channel Partners
                        </DialogTitle>
                        <DialogDescription className="pt-2 text-slate-600">
                            Are you sure you want to permanently delete <span className="font-bold text-slate-900">all {cpsCount} Channel Partners</span> from the database?
                            <br /><br />
                            <span className="text-red-600 font-semibold">Warning:</span> This action is permanent and cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex sm:justify-end gap-2 mt-4">
                        <Button variant="outline" onClick={() => onDeleteAllCpsOpenChange(false)} disabled={isBulkDeleting}>
                            Cancel
                        </Button>
                        <Button variant="destructive" onClick={onConfirmDeleteAllCps} disabled={isBulkDeleting}>
                            {isBulkDeleting ? 'Deleting...' : 'Yes, Delete All Channel Partners'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default DeleteConfirmDialogs;
