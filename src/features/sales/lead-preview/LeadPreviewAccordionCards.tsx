import React from 'react';
import { type LeadSourceContext } from './leadPreviewConfig';
import { PreviewEnquiryCard } from '@/features/sales/lead-preview/cards/PreviewEnquiryCard';
import { PreviewVisitCard } from '@/features/sales/lead-preview/cards/PreviewVisitCard';
import { PreviewRevisitCard } from '@/features/sales/lead-preview/cards/PreviewRevisitCard';
import { PreviewBookingCard } from '@/features/sales/lead-preview/cards/PreviewBookingCard';
import { PreviewPaymentCard } from '@/features/sales/lead-preview/cards/PreviewPaymentCard';
import { PreviewRegistrationCard } from '@/features/sales/lead-preview/cards/PreviewRegistrationCard';
import { PreviewCancellationCard } from '@/features/sales/lead-preview/cards/PreviewCancellationCard';
import { PreviewLastActivityCard } from '@/features/sales/lead-preview/cards/PreviewLastActivityCard';

interface LeadPreviewAccordionCardsProps {
  visibleSections: Set<string>;
  openSections: Record<string, boolean>;
  onToggleSection: (key: string) => void;
  onNavigateToSection: (sectionPath: string) => void;
  sourceContext?: LeadSourceContext;
}

/** Arranges the 7 pipeline accordion cards and Last Activity summary inside LeadPreviewPanel. */
export const LeadPreviewAccordionCards: React.FC<LeadPreviewAccordionCardsProps> = ({
  visibleSections,
  openSections,
  onToggleSection,
  onNavigateToSection,
}) => (
  <>
    {/* ACCORDION CARDS SECTION */}
    <div className="space-y-3.5 pt-2">
      {/* 1. Lead Enquiry Info Card */}
      {visibleSections.has('enquiry') && (
        <PreviewEnquiryCard
          isOpen={Boolean(openSections.enquiry)}
          onToggle={() => onToggleSection('enquiry')}
          onOpenFullPage={() => onNavigateToSection('enquiry')}
        />
      )}

      {/* 2. Visit Card */}
      {visibleSections.has('visit') && (
        <PreviewVisitCard
          isOpen={Boolean(openSections.visit)}
          onToggle={() => onToggleSection('visit')}
          onOpenFullPage={() => onNavigateToSection('visit')}
        />
      )}

      {/* 3. Revisit Card */}
      {visibleSections.has('revisit') && (
        <PreviewRevisitCard
          isOpen={Boolean(openSections.revisit)}
          onToggle={() => onToggleSection('revisit')}
          onOpenFullPage={() => onNavigateToSection('revisit')}
        />
      )}

      {/* 4. Booking Card */}
      {visibleSections.has('booking') && (
        <PreviewBookingCard
          isOpen={Boolean(openSections.booking)}
          onToggle={() => onToggleSection('booking')}
          onOpenFullPage={() => onNavigateToSection('booking')}
        />
      )}

      {/* 5. Payment Card */}
      {visibleSections.has('payment') && (
        <PreviewPaymentCard
          isOpen={Boolean(openSections.payment)}
          onToggle={() => onToggleSection('payment')}
          onOpenFullPage={() => onNavigateToSection('payment')}
        />
      )}

      {/* 6. Registration Card */}
      {visibleSections.has('registration') && (
        <PreviewRegistrationCard
          isOpen={Boolean(openSections.registration)}
          onToggle={() => onToggleSection('registration')}
          onOpenFullPage={() => onNavigateToSection('registration')}
        />
      )}

      {/* 7. Cancellation Card (Red Themed Card) */}
      {visibleSections.has('cancellation') && (
        <PreviewCancellationCard
          isOpen={Boolean(openSections.cancellation)}
          onToggle={() => onToggleSection('cancellation')}
          onOpenFullPage={() => onNavigateToSection('cancellation')}
        />
      )}
    </div>

    {/* LAST ACTIVITY SECTION */}
    <PreviewLastActivityCard />
  </>
);
