import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardHeaderProps {
    onLogout: () => void;
}

const DashboardHeader = ({ onLogout }: DashboardHeaderProps) => {
    return (
        <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-gradient-to-r from-[#2D1B4E] to-[#4A3066] text-white">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl text-white">
                    <div className="h-8 w-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center text-white">
                        A
                    </div>
                    <span>Admin Dashboard</span>
                </div>
                <Button variant="ghost" size="sm" onClick={onLogout} className="text-white hover:bg-white/10 hover:text-white">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </div>
        </header>
    );
};

export default DashboardHeader;
