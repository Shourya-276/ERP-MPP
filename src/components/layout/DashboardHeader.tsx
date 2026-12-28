import React, { useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import megaplexLogo from '@/assets/megaplex-logo.png';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet';
import { ReceptionistSidebarContent } from '@/features/receptionist/components/ReceptionistSidebar';
import SalesSidebar from '@/features/sales/components/SalesSidebar';
import { IpadSearch, SearchResult } from '@/features/receptionist/components/IpadSearch';
import { FeedbackFormModal } from '@/features/receptionist/components/FeedbackFormModal';
import NotificationDrawer from '@/components/common/NotificationDrawer';

interface DashboardHeaderProps {
  onNotificationClick?: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onNotificationClick }) => {
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<{ friendlyId: string; customerName: string } | null>(null);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const handleGiveFeedback = (lead: SearchResult) => {
    setSelectedLead(lead);
    setIsFeedbackModalOpen(true);
  };

  const handleBellClick = () => {
    if (onNotificationClick) {
      onNotificationClick();
    }
    setIsNotificationOpen(true);
  };

  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isSalesRoute = window.location.pathname.startsWith('/sales') ||
    window.location.pathname.startsWith('/projects') ||
    window.location.pathname === '/dashboard';

  return (
    <header className="h-16 bg-gradient-to-r from-[#2D1B4E] to-[#4A3066] flex items-center justify-between px-4 sm:px-6 shrink-0 border-b border-white/10 relative z-40">
      {/* Mobile Menu & Logo */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 -ml-2">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72 border-r-0 bg-[#FBF2FF] z-50">
              <SheetHeader className="p-4 bg-gradient-to-r from-[#2D1B4E] to-[#4A3066] text-left">
                <SheetTitle className="text-white gold-text text-xl">Megaplex Prime</SheetTitle>
              </SheetHeader>
              <div className="h-[calc(100vh-64px)] overflow-y-auto">
                {isSalesRoute ? (
                  <SalesSidebar isMobileDrawer onClose={() => setIsSheetOpen(false)} />
                ) : (
                  <ReceptionistSidebarContent isDrawer onClose={() => setIsSheetOpen(false)} />
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <img
          src={megaplexLogo}
          alt="Megaplex Prime"
          className="h-9 w-auto object-contain"
        />
      </div>

      {/* Search - Hidden on mobile */}
      <div className="flex-1 hidden min-[481px]:flex justify-center mx-8">
        <IpadSearch
          containerClassName="w-full max-w-2xl mb-0"
          inputClassName="w-full pl-12 pr-10 h-10 bg-[#E2E8F0] border-none text-[#60337C] placeholder:text-[#60337C]/60 rounded-full focus-visible:ring-0 text-sm font-medium"
          onGiveFeedback={handleGiveFeedback}
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 md:gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBellClick}
          className="bg-[#F3E8FF] hover:bg-white text-[#60337C] rounded-lg w-9 h-9 md:w-10 md:h-10 relative cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        </Button>
        <Avatar className="h-9 w-9 md:h-10 md:w-10 border-2 border-white/20">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback className="bg-megaplex-gold text-megaplex-purple-dark font-semibold text-sm">
            SA
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Feedback Modal for search results */}
      <FeedbackFormModal
        open={isFeedbackModalOpen}
        onOpenChange={setIsFeedbackModalOpen}
        customerName={selectedLead?.customerName}
        friendlyId={selectedLead?.friendlyId}
      />

      {/* Notification Drawer */}
      <NotificationDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />
    </header>
  );
};

export default DashboardHeader;
