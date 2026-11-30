import { Search, RefreshCw, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Lead } from './types';

interface LeadsTableCardProps {
    leadsCount: number;
    filteredLeads: Lead[];
    isLoading: boolean;
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onRefresh: () => void;
    onOpenDeleteAll: () => void;
    onViewDetails: (friendlyId: string) => void;
    onDeleteLead: (friendlyId: string) => void;
}

const LeadsTableCard = ({
    leadsCount,
    filteredLeads,
    isLoading,
    searchTerm,
    onSearchChange,
    onRefresh,
    onOpenDeleteAll,
    onViewDetails,
    onDeleteLead,
}: LeadsTableCardProps) => {
    return (
        <Card className="shadow-sm border-none bg-white">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Leads Overview</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                            Manage and view all incoming leads from various sources
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search leads..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => onSearchChange(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="icon" onClick={onRefresh} disabled={isLoading}>
                            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                        </Button>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={onOpenDeleteAll}
                            disabled={isLoading || leadsCount === 0}
                            className="flex items-center gap-1.5 shadow-sm whitespace-nowrap"
                        >
                            <Trash2 className="h-4 w-4" />
                            <span>Delete All Leads</span>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border overflow-hidden">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="w-[110px]">ID</TableHead>
                                <TableHead>Captured By</TableHead>
                                <TableHead>Customer Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Purpose</TableHead>
                                <TableHead>Scheduled Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell colSpan={8} className="h-12 animate-pulse bg-slate-100/50"></TableCell>
                                    </TableRow>
                                ))
                            ) : filteredLeads.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                                        No leads found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredLeads.map((lead) => (
                                    <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                                        <TableCell className="font-medium text-primary">
                                            {lead.friendlyId}
                                        </TableCell>
                                        <TableCell>
                                            {lead.createdBy?.name ? (
                                                <div className="flex flex-col">
                                                    <span className="font-semibold text-slate-900 text-xs">{lead.createdBy.name}</span>
                                                    <span className="text-[11px] text-muted-foreground">{lead.createdBy.email || lead.createdByEmail}</span>
                                                </div>
                                            ) : lead.createdByEmail ? (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-purple-50 text-[#4A1D59] border border-purple-200">
                                                    {lead.createdByEmail}
                                                </span>
                                            ) : (
                                                <span className="text-xs text-slate-400 italic">Direct / Walk-in</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <button
                                                onClick={() => onViewDetails(lead.friendlyId)}
                                                className="hover:underline font-medium text-left"
                                            >
                                                {lead.customerName}
                                            </button>
                                        </TableCell>
                                        <TableCell>{lead.phone}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className="font-normal capitalize">
                                                {lead.source?.toLowerCase().replace('_', ' ')}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{lead.purpose || '-'}</TableCell>
                                        <TableCell>{new Date(lead.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => onViewDetails(lead.friendlyId)}
                                                >
                                                    <Eye className="h-4 w-4 text-slate-600" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => onDeleteLead(lead.friendlyId)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
};

export default LeadsTableCard;
