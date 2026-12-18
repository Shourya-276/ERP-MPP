import { Search, RefreshCw, Trash2, MapPin } from 'lucide-react';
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
import type { ChannelPartner } from './types';

interface ChannelPartnersTableCardProps {
    cpsCount: number;
    filteredCps: ChannelPartner[];
    isCpsLoading: boolean;
    cpSearchTerm: string;
    onSearchChange: (value: string) => void;
    onRefresh: () => void;
    onOpenDeleteAll: () => void;
}

const ChannelPartnersTableCard = ({
    cpsCount,
    filteredCps,
    isCpsLoading,
    cpSearchTerm,
    onSearchChange,
    onRefresh,
    onOpenDeleteAll,
}: ChannelPartnersTableCardProps) => {
    return (
        <Card className="shadow-sm border-none bg-white">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <CardTitle>Channel Partners Overview</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                            Manage and view registered Channel Partners
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search CPs..."
                                className="pl-10"
                                value={cpSearchTerm}
                                onChange={(e) => onSearchChange(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="icon" onClick={onRefresh} disabled={isCpsLoading}>
                            <RefreshCw className={`h-4 w-4 ${isCpsLoading ? 'animate-spin' : ''}`} />
                        </Button>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={onOpenDeleteAll}
                            disabled={isCpsLoading || cpsCount === 0}
                            className="flex items-center gap-1.5 shadow-sm whitespace-nowrap"
                        >
                            <Trash2 className="h-4 w-4" />
                            <span>Delete All CPs</span>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border overflow-hidden">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead>CP Name</TableHead>
                                <TableHead>Firm Name</TableHead>
                                <TableHead>Phone</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Registered Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isCpsLoading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell colSpan={6} className="h-12 animate-pulse bg-slate-100/50"></TableCell>
                                    </TableRow>
                                ))
                            ) : filteredCps.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                                        No Channel Partners found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredCps.map((cp) => (
                                    <TableRow key={cp.id} className="hover:bg-slate-50/50 transition-colors">
                                        <TableCell className="font-semibold text-slate-900">
                                            {cp.cpName}
                                        </TableCell>
                                        <TableCell className="font-medium text-slate-700">
                                            {cp.firmName}
                                        </TableCell>
                                        <TableCell>{cp.phone}</TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {cp.email || '-'}
                                        </TableCell>
                                        <TableCell>
                                            {cp.location ? (
                                                <div className="flex items-center gap-1.5 text-slate-800">
                                                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                                    <span>{cp.location}</span>
                                                </div>
                                            ) : (
                                                <span className="text-slate-400 italic">Not provided</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {new Date(cp.createdAt).toLocaleDateString()}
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

export default ChannelPartnersTableCard;
