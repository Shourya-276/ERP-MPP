import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import {
    Trash2,
    Eye,
    LogOut,
    Users,
    Calendar,
    Phone,
    MapPin,
    Briefcase,
    Search,
    RefreshCw,
    Handshake
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import api from '@/lib/api';
import type { Lead, ChannelPartner } from '@/features/admin/dashboard/types';
import DetailItem from '@/features/admin/dashboard/DetailItem';
import DashboardHeader from '@/features/admin/dashboard/DashboardHeader';
import DashboardStats from '@/features/admin/dashboard/DashboardStats';
import LeadsTableCard from '@/features/admin/dashboard/LeadsTableCard';
import ChannelPartnersTableCard from '@/features/admin/dashboard/ChannelPartnersTableCard';
import LeadDetailsSheet from '@/features/admin/dashboard/LeadDetailsSheet';
import DeleteConfirmDialogs from '@/features/admin/dashboard/DeleteConfirmDialogs';

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'leads' | 'cps'>('leads');
    const [leads, setLeads] = useState<Lead[]>([]);
    const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Channel Partners States
    const [cps, setCps] = useState<ChannelPartner[]>([]);
    const [filteredCps, setFilteredCps] = useState<ChannelPartner[]>([]);
    const [isCpsLoading, setIsCpsLoading] = useState(false);
    const [cpSearchTerm, setCpSearchTerm] = useState('');

    // Selection for Detail Drawer
    const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [leadDetails, setLeadDetails] = useState<{
        friendlyId: string;
        customerName?: string | null;
        phone: string;
        email?: string | null;
        createdAt: string;
        createdByEmail?: string | null;
        createdBy?: { id: number; name: string; email: string } | null;
        signature?: string | null;
        title?: string | null;
        gender?: string | null;
        age?: string | null;
        nationality?: string | null;
        maritalStatus?: string | null;
        dob?: string | null;
        spouseName?: string | null;
        spousePhone?: string | null;
        aadhar?: string | null;
        residenceType?: string | null;
        address?: string | null;
        location?: string | null;
        city?: string | null;
        subLocation?: string | null;
        pinCode?: string | null;
        workType?: string | null;
        jobTitle?: string | null;
        orgName?: string | null;
        companyType?: string | null;
        businessType?: string | null;
        yearsInBusiness?: string | null;
        fieldOfWork?: string | null;
        yearsOfExperience?: string | null;
        prevOccupation?: string | null;
        yearsSinceRetirement?: string | null;
        department?: string | null;
        designation?: string | null;
        yearsOfService?: string | null;
        purpose?: string | null;
        config?: string | null;
        budget?: string | null;
        possession?: string | null;
        floor?: string | null;
        view?: string | null;
        source?: string | null;
        sourcesList?: string | null;
        refName?: string | null;
        refContact?: string | null;
        cpFirm?: string | null;
        cpExec?: string | null;
        cpPhone?: string | null;
        feedbacks?: Array<{ id: number; overall: number; comment?: string | null }>;
        interactions?: Array<{ id: number; type: string; content?: string | null; createdAt: string }>;
    } | null>(null);
    const [isDetailsLoading, setIsDetailsLoading] = useState(false);

    // Selection for Delete Dialog
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

    // Delete All States
    const [isDeleteAllLeadsOpen, setIsDeleteAllLeadsOpen] = useState(false);
    const [isDeleteAllCpsOpen, setIsDeleteAllCpsOpen] = useState(false);
    const [isBulkDeleting, setIsBulkDeleting] = useState(false);

    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        // Simple auth check using localStorage
        const adminUser = localStorage.getItem('adminUser');
        if (!adminUser) {
            navigate('/admin/login');
            return;
        }
        fetchLeads();
        fetchCps();
    }, [navigate]);

    useEffect(() => {
        const results = leads.filter(lead =>
            lead.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.friendlyId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.phone?.includes(searchTerm) ||
            lead.createdByEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.createdBy?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.createdBy?.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredLeads(results);
    }, [searchTerm, leads]);

    useEffect(() => {
        const results = cps.filter(cp =>
            cp.cpName?.toLowerCase().includes(cpSearchTerm.toLowerCase()) ||
            cp.firmName?.toLowerCase().includes(cpSearchTerm.toLowerCase()) ||
            cp.phone?.includes(cpSearchTerm) ||
            cp.email?.toLowerCase().includes(cpSearchTerm.toLowerCase()) ||
            cp.location?.toLowerCase().includes(cpSearchTerm.toLowerCase())
        );
        setFilteredCps(results);
    }, [cpSearchTerm, cps]);

    const fetchLeads = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/admin/leads');
            const data = response.data;
            setLeads(data);
            setFilteredLeads(data);
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to fetch leads",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const fetchCps = async () => {
        setIsCpsLoading(true);
        try {
            const response = await api.get('/cps');
            const data = response.data;
            setCps(data);
            setFilteredCps(data);
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to fetch Channel Partners",
            });
        } finally {
            setIsCpsLoading(false);
        }
    };

    const fetchLeadDetails = async (friendlyId: string) => {
        setIsDetailsLoading(true);
        setSelectedLeadId(friendlyId);
        setIsDetailOpen(true);
        try {
            const response = await api.get(`/admin/leads/${friendlyId}`);
            const data = response.data;
            setLeadDetails(data);
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to fetch lead details",
            });
            setIsDetailOpen(false);
        } finally {
            setIsDetailsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirmId) return;

        try {
            const response = await api.delete(`/admin/leads/${deleteConfirmId}`);

            if (response.status === 200) {
                toast({
                    title: "Success",
                    description: "Lead deleted successfully",
                });
                setLeads(leads.filter(l => l.friendlyId !== deleteConfirmId));
            } else {
                throw new Error('Failed to delete');
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not delete lead",
            });
        } finally {
            setIsDeleteDialogOpen(false);
            setDeleteConfirmId(null);
        }
    };

    const handleDeleteAllLeads = async () => {
        setIsBulkDeleting(true);
        try {
            const response = await api.delete('/admin/leads/all');
            if (response.status === 200) {
                toast({
                    title: "Success",
                    description: "All leads deleted successfully",
                });
                setLeads([]);
                setFilteredLeads([]);
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not delete all leads",
            });
        } finally {
            setIsBulkDeleting(false);
            setIsDeleteAllLeadsOpen(false);
        }
    };

    const handleDeleteAllCps = async () => {
        setIsBulkDeleting(true);
        try {
            const response = await api.delete('/admin/cps/all');
            if (response.status === 200) {
                toast({
                    title: "Success",
                    description: "All Channel Partners deleted successfully",
                });
                setCps([]);
                setFilteredCps([]);
            }
        } catch (error) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not delete all Channel Partners",
            });
        } finally {
            setIsBulkDeleting(false);
            setIsDeleteAllCpsOpen(false);
        }
    };

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('adminUser');
            navigate('/admin/login');
        }
    };
    return (
        <div className="min-h-screen bg-slate-50/50">
            {/* Header */}
            <DashboardHeader onLogout={handleLogout} />

            <main className="container py-8">
                <div className="flex flex-col gap-6">
                    <DashboardStats
                        leadsCount={leads.length}
                        cpsCount={cps.length}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    {activeTab === 'leads' ? (
                        /* Table View for Leads */
                        <LeadsTableCard
                            leadsCount={leads.length}
                            filteredLeads={filteredLeads}
                            isLoading={isLoading}
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                            onRefresh={fetchLeads}
                            onOpenDeleteAll={() => setIsDeleteAllLeadsOpen(true)}
                            onViewDetails={fetchLeadDetails}
                            onDeleteLead={(friendlyId) => {
                                setDeleteConfirmId(friendlyId);
                                setIsDeleteDialogOpen(true);
                            }}
                        />
                    ) : (
                        /* Table View for Channel Partners */
                        <ChannelPartnersTableCard
                            cpsCount={cps.length}
                            filteredCps={filteredCps}
                            isCpsLoading={isCpsLoading}
                            cpSearchTerm={cpSearchTerm}
                            onSearchChange={setCpSearchTerm}
                            onRefresh={fetchCps}
                            onOpenDeleteAll={() => setIsDeleteAllCpsOpen(true)}
                        />
                    )}
                </div>
            </main>

            {/* Lead Details Drawer */}
            <LeadDetailsSheet
                open={isDetailOpen}
                onOpenChange={setIsDetailOpen}
                isLoading={isDetailsLoading}
                leadDetails={leadDetails}
            />

            <DeleteConfirmDialogs
                deleteConfirmId={deleteConfirmId}
                isDeleteDialogOpen={isDeleteDialogOpen}
                onDeleteDialogOpenChange={setIsDeleteDialogOpen}
                onConfirmDeleteLead={handleDelete}
                leadsCount={leads.length}
                isDeleteAllLeadsOpen={isDeleteAllLeadsOpen}
                onDeleteAllLeadsOpenChange={setIsDeleteAllLeadsOpen}
                onConfirmDeleteAllLeads={handleDeleteAllLeads}
                cpsCount={cps.length}
                isDeleteAllCpsOpen={isDeleteAllCpsOpen}
                onDeleteAllCpsOpenChange={setIsDeleteAllCpsOpen}
                onConfirmDeleteAllCps={handleDeleteAllCps}
                isBulkDeleting={isBulkDeleting}
            />
        </div>
    );
};

export default AdminDashboard;
