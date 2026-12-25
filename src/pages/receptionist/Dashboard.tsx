import React, { useState } from 'react';
import { Calendar as CalendarIcon, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

// Components
import DashboardHeader from '@/components/layout/DashboardHeader';
import DashboardWelcomeRow from '@/components/common/DashboardWelcomeRow';
import CalendarWidget from '@/components/common/CalendarWidget';
import { ReceptionistSidebar } from '@/features/receptionist/components/ReceptionistSidebar';
import { ReceptionistStats } from '@/features/receptionist/components/ReceptionistStats';
import { ReceptionistVisitsTable } from '@/features/receptionist/components/ReceptionistVisitsTable';

/**
 * ReceptionistDashboard Component
 * 
 * The main dashboard view for the Receptionist role.
 * Layout:
 * - Header (Top, Full Width)
 * - Sidebar (Left, Fixed/Flex)
 * - Main Content (Right, Scrollable)
 *   - Greeting & Calendar
 *   - Statistics & Filters
 *   - Recent Visits Table
 */
const ReceptionistDashboard: React.FC = () => {
    const { user } = useAuth();
    // State to manage the active time filter for statistics
    const [activeFilter, setActiveFilter] = useState('Today');
    // State for filtering the leads table from stat card clicks
    const [statFilter, setStatFilter] = useState('All');
    // State to toggle visibility of stats cards
    const [showStats, setShowStats] = useState(true);

    return (
        <div className="flex flex-col h-screen bg-gray-50">
            {/* Full Width Global Header */}
            <DashboardHeader />

            <div className="flex flex-1 overflow-hidden">
                {/* Left Navigation Sidebar */}
                <ReceptionistSidebar />

                {/* Main Content Area */}
                <div className="flex-1 p-4 md:p-6 overflow-y-auto">
                    <div className="space-y-4 md:space-y-6 max-w-7xl mx-auto">

                        {/* Top Section: Shared Welcome Banner & Calendar Widget */}
                        <DashboardWelcomeRow
                            userName={user?.name}
                            fallbackName="Sara"
                            calendar={<CalendarWidget />}
                        />

                        {/* Middle Section: Lead Overview Stats with Filters */}
                        <div className="relative z-10 px-1">
                            <div className="flex flex-col gap-4 mb-6">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-3">
                                        <h2 className="text-xl md:text-2xl font-bold text-[#1a1a1a]">Your Lead Overview</h2>
                                        <button
                                            onClick={() => setShowStats(!showStats)}
                                            className="bg-[#60337C] text-white px-3 py-1.5 rounded-full font-bold shadow-lg flex items-center gap-1.5 hover:bg-[#5c246f] active:scale-95 transition-all text-xs shrink-0"
                                        >
                                            {showStats ? (
                                                <>
                                                    <EyeOff className="w-3.5 h-3.5" />
                                                    Hide Stats
                                                </>
                                            ) : (
                                                <>
                                                    <Eye className="w-3.5 h-3.5" />
                                                    Show Stats
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <p className="text-xs md:text-sm text-gray-500">Showing data for the last 30 days</p>
                                </div>

                                {/* Time Period Filters */}
                                <div className="flex items-center gap-3">
                                    <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth">
                                        {['Today', 'This Month', 'Nov', 'Oct', 'Sep'].map((filter) => (
                                            <button
                                                key={filter}
                                                onClick={() => setActiveFilter(filter)}
                                                className={`rounded-xl text-[10px] md:text-sm font-bold transition-all whitespace-nowrap px-6 py-2.5 shadow-sm active:scale-95 ${activeFilter === filter
                                                    ? 'bg-[#60337C] text-white shadow-purple-200'
                                                    : 'text-gray-400 hover:text-[#60337C] hover:bg-purple-50/50'
                                                    }`}
                                            >
                                                {filter}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="hidden md:block w-px h-6 bg-gray-200 mx-1" />
                                    <button className="h-11 w-11 shrink-0 flex items-center justify-center text-[#60337C] hover:bg-white hover:shadow-md rounded-2xl border border-gray-100 transition-all active:scale-95">
                                        <CalendarIcon className="w-4 h-4 md:w-5 md:h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Statistics Cards */}
                            {showStats && (
                                <div className="pt-3">
                                    <ReceptionistStats
                                        activeFilter={statFilter}
                                        onFilterChange={setStatFilter}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Bottom Section: Visits Table */}
                        <ReceptionistVisitsTable externalStatusFilter={statFilter} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReceptionistDashboard;
