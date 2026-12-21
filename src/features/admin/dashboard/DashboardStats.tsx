import { Users, Handshake } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardStatsProps {
    leadsCount: number;
    cpsCount: number;
    activeTab: 'leads' | 'cps';
    onTabChange: (tab: 'leads' | 'cps') => void;
}

const DashboardStats = ({
    leadsCount,
    cpsCount,
    activeTab,
    onTabChange,
}: DashboardStatsProps) => {
    return (
        <>
            {/* Stats Summary */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="shadow-sm border-none bg-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Leads</CardTitle>
                        <Users className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{leadsCount}</div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-none bg-white">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Channel Partners</CardTitle>
                        <Handshake className="h-4 w-4 text-[#FF5500]" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{cpsCount}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Premium Tab Selector */}
            <div className="flex border-b border-slate-200 gap-2">
                <button
                    onClick={() => onTabChange('leads')}
                    className={`flex items-center gap-2 px-6 py-3 font-medium text-sm transition-all border-b-2 -mb-[2px] ${
                        activeTab === 'leads'
                            ? 'border-primary text-primary font-semibold'
                            : 'border-transparent text-muted-foreground hover:text-slate-800'
                    }`}
                >
                    <Users className="h-4 w-4" />
                    Leads ({leadsCount})
                </button>
                <button
                    onClick={() => onTabChange('cps')}
                    className={`flex items-center gap-2 px-6 py-3 font-medium text-sm transition-all border-b-2 -mb-[2px] ${
                        activeTab === 'cps'
                            ? 'border-[#FF5500] text-[#FF5500] font-semibold'
                            : 'border-transparent text-muted-foreground hover:text-slate-800'
                    }`}
                >
                    <Handshake className="h-4 w-4" />
                    Channel Partners ({cpsCount})
                </button>
            </div>
        </>
    );
};

export default DashboardStats;
