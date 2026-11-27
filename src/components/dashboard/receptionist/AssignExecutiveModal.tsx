import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, UserCheck, AlertCircle, ChevronDown } from 'lucide-react';
import api from '@/lib/api';
import { getApiErrorMessage } from '@/lib/utils';

interface SalesExecutive {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    assignedLeadCount: number;
}

interface AssignExecutiveModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Called after a successful assignment so the parent can refresh */
    onAssignSuccess: () => void;
    customerName: string;
    /** The friendlyId of the lead to assign, e.g. "LEAD-0001" */
    leadFriendlyId: string;
}

export const AssignExecutiveModal: React.FC<AssignExecutiveModalProps> = ({
    open,
    onOpenChange,
    onAssignSuccess,
    customerName,
    leadFriendlyId,
}) => {
    const [executives, setExecutives] = useState<SalesExecutive[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoadingExecs, setIsLoadingExecs] = useState(false);
    const [isAssigning, setIsAssigning] = useState(false);
    const [isMovingToWaitlist, setIsMovingToWaitlist] = useState(false);
    const [fetchError, setFetchError] = useState<string | null>(null);
    const [assignError, setAssignError] = useState<string | null>(null);

    /** Fetch sales executives fresh every time the modal opens */
    const fetchExecutives = useCallback(async () => {
        setIsLoadingExecs(true);
        setFetchError(null);
        setSelectedId(null);
        setIsDropdownOpen(false);
        setAssignError(null);
        try {
            const response = await api.get('/leads/sales-executives');
            setExecutives(Array.isArray(response.data) ? response.data : []);
        } catch (err: unknown) {
            console.error('Failed to fetch sales executives:', err);
            setFetchError('Could not load sales executives. Please try again.');
            setExecutives([]);
        } finally {
            setIsLoadingExecs(false);
        }
    }, []);

    useEffect(() => {
        if (open) {
            fetchExecutives();
        }
    }, [open, fetchExecutives]);

    const handleAssign = async () => {
        if (selectedId === null) return;
        setIsAssigning(true);
        setAssignError(null);
        try {
            await api.post(`/leads/${leadFriendlyId}/assign`, {
                salesExecutiveId: selectedId,
            });
            onAssignSuccess();
            onOpenChange(false);
        } catch (err: unknown) {
            console.error('Assign lead error:', err);
            setAssignError(
                getApiErrorMessage(err, 'Failed to assign lead. Please try again.')
            );
        } finally {
            setIsAssigning(false);
        }
    };

    const handleMoveToWaitlist = async () => {
        setIsMovingToWaitlist(true);
        setAssignError(null);
        try {
            await api.patch(`/leads/${leadFriendlyId}/waitlist`);
            onAssignSuccess();
            onOpenChange(false);
        } catch (err: unknown) {
            console.error('Move to waitlist error:', err);
            setAssignError(
                getApiErrorMessage(err, 'Failed to move lead to waitlist. Please try again.')
            );
        } finally {
            setIsMovingToWaitlist(false);
        }
    };

    const selectedExecutive = executives.find((e) => e.id === selectedId);
    const allOccupied = executives.length > 0 && executives.every((e) => e.assignedLeadCount > 0);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md rounded-2xl p-0 gap-0 overflow-visible bg-white shadow-2xl">
                {/* Modal Header */}
                <DialogHeader className="p-5 pb-3 border-b border-gray-100 space-y-0">
                    <DialogTitle className="text-lg font-bold text-gray-900">
                        Assign to Executive
                    </DialogTitle>
                </DialogHeader>

                {/* Main Content Area - No Outer Scrollbar */}
                <div className="p-5 space-y-4">
                    {/* Customer Info Box */}
                    <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">Customer</label>
                        <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-100">
                            <div className="font-bold text-gray-900 text-sm">{customerName}</div>
                            <div className="text-xs text-gray-500">Lead: {leadFriendlyId}</div>
                        </div>
                    </div>

                    {/* Executive Selection */}
                    <div className="space-y-1.5 relative">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Choose Sales Executive
                        </label>

                        {/* Loading state */}
                        {isLoadingExecs && (
                            <div className="flex items-center justify-center py-4 text-gray-400">
                                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                <span className="text-xs">Loading executives…</span>
                            </div>
                        )}

                        {/* Fetch error */}
                        {!isLoadingExecs && fetchError && (
                            <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl p-3 text-xs">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{fetchError}</span>
                                <button
                                    className="ml-auto underline text-xs hover:text-red-800"
                                    onClick={fetchExecutives}
                                >
                                    Retry
                                </button>
                            </div>
                        )}

                        {/* Empty state */}
                        {!isLoadingExecs && !fetchError && executives.length === 0 && (
                            <div className="text-center py-4 text-gray-400 text-xs bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                No sales executives found in the system.
                            </div>
                        )}

                        {/* All Executives Occupied Note */}
                        {!isLoadingExecs && !fetchError && allOccupied && (
                            <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-xl p-2.5 text-xs font-medium mb-1">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>All Sales Executive are Occupied</span>
                            </div>
                        )}

                        {/* Executive Selection Dropdown */}
                        {!isLoadingExecs && executives.length > 0 && (
                            <div className="relative w-full">
                                <button
                                    type="button"
                                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                                    className={`w-full h-11 rounded-xl border px-3.5 flex items-center justify-between text-sm font-medium text-gray-800 focus:outline-none transition-all text-left cursor-pointer ${
                                        isDropdownOpen
                                            ? 'border-[#4A1D59] ring-2 ring-[#4A1D59]/20 bg-white'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    {selectedExecutive ? (
                                        <div className="flex items-center gap-2.5">
                                            {/* Red/Green dot on left corner */}
                                            <span
                                                className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                                                    selectedExecutive.assignedLeadCount > 0 ? 'bg-red-500' : 'bg-green-500'
                                                }`}
                                            />
                                            <span className="text-gray-900">{selectedExecutive.name}</span>
                                        </div>
                                    ) : (
                                        <span className="text-gray-400 font-normal">Select Sales Executive</span>
                                    )}
                                    <ChevronDown
                                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                                            isDropdownOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                {/* Dropdown Menu Overlay */}
                                {isDropdownOpen && (
                                    <>
                                        {/* Backdrop to close dropdown on click outside */}
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setIsDropdownOpen(false)}
                                        />

                                        {/* Floating Dropdown Overlay */}
                                        <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-48 overflow-y-auto rounded-xl border border-gray-200 bg-white p-1 shadow-xl space-y-0.5">
                                            {executives.map((exec) => {
                                                const isSelected = selectedId === exec.id;
                                                const isBusy = exec.assignedLeadCount > 0;
                                                return (
                                                    <button
                                                        key={exec.id}
                                                        type="button"
                                                        onClick={() => {
                                                            if (isSelected) {
                                                                setSelectedId(null);
                                                            } else {
                                                                setSelectedId(exec.id);
                                                            }
                                                            setIsDropdownOpen(false);
                                                        }}
                                                        className={`w-full text-left rounded-lg px-3 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                                                            isSelected
                                                                ? 'bg-purple-50 text-[#4A1D59] font-semibold border border-purple-200'
                                                                : 'hover:bg-purple-50/50 text-gray-800'
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            {/* Red/Green dot on left corner */}
                                                            <span
                                                                className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                                                                    isBusy ? 'bg-red-500' : 'bg-green-500'
                                                                }`}
                                                            />
                                                            <span>{exec.name}</span>
                                                        </div>

                                                        {isBusy ? (
                                                            <span className="text-[11px] text-gray-400">
                                                                ({exec.assignedLeadCount} lead{exec.assignedLeadCount > 1 ? 's' : ''})
                                                            </span>
                                                        ) : (
                                                            <span className="text-[11px] text-green-600 font-normal">Available</span>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Move to Waitlist Option */}
                    <div className="pt-1">
                        <Button
                            variant="outline"
                            onClick={handleMoveToWaitlist}
                            disabled={selectedId !== null || isAssigning || isMovingToWaitlist}
                            className="rounded-xl h-10 px-4 w-full border-purple-400 text-purple-600 hover:bg-purple-50 hover:text-purple-700 font-medium text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {isMovingToWaitlist ? (
                                <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" />
                                    Moving…
                                </>
                            ) : (
                                'Move to Waitlist'
                            )}
                        </Button>
                    </div>

                    {/* Assign error */}
                    {assignError && (
                        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl p-2.5 text-xs">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{assignError}</span>
                        </div>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className="p-3.5 px-5 flex gap-2 justify-end border-t border-gray-100 items-center bg-gray-50/50 rounded-b-2xl">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isAssigning || isMovingToWaitlist}
                        className="rounded-xl h-10 px-4 text-xs border-gray-200 font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    >
                        Cancel
                    </Button>

                    <Button
                        onClick={handleAssign}
                        disabled={selectedId === null || isAssigning || isMovingToWaitlist}
                        className="rounded-xl h-10 px-5 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium disabled:opacity-50 gap-1.5"
                    >
                        {isAssigning ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Assigning…
                            </>
                        ) : (
                            <>
                                <UserCheck className="w-3.5 h-3.5" />
                                {selectedExecutive ? `Assign to ${selectedExecutive.name}` : 'Assign'}
                            </>
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
