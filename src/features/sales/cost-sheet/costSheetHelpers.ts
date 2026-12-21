export interface CostSheetLead {
  id?: string;
  name?: string;
  client?: string;
  customer?: string;
  [key: string]: unknown;
}

export interface CostSheetFormProps {
  isOpen: boolean;
  onClose: () => void;
  lead?: CostSheetLead | null;
}

export interface PaymentMilestone {
  sr: number;
  milestone: string;
  percentage: string;
}

export const getGstAmount = (gst: string) => {
  switch (gst) {
    case '1%': return '₹37,520';
    case '5%': return '₹1,87,600';
    case '12%': return '₹4,50,240';
    case '18%': return '₹6,75,360';
    default: return '₹0';
  }
};

export const getStampDutyAmount = (stamp: string) => {
  switch (stamp) {
    case '1%': return '₹1,01,250';
    case '2%': return '₹2,02,500';
    case '3%': return '₹3,03,750';
    default: return '₹0';
  }
};

export const getMetroCessAmount = (cess: string) => {
  switch (cess) {
    case '1%': return '₹1,34,500';
    case '2%': return '₹2,69,000';
    default: return '₹0';
  }
};

export const getPaymentPlanMilestones = (plan: string): PaymentMilestone[] => {
  switch (plan) {
    case '20-80 Scheme':
      return [
        { sr: 1, milestone: 'On Booking', percentage: '20%' },
        { sr: 2, milestone: 'On Possession', percentage: '80%' },
      ];
    case '25-25-25-25':
      return [
        { sr: 1, milestone: 'On Booking', percentage: '25%' },
        { sr: 2, milestone: 'Within 90 days of Booking', percentage: '25%' },
        { sr: 3, milestone: 'On Possession', percentage: '25%' },
        { sr: 4, milestone: 'On Registration', percentage: '25%' },
      ];
    case '10-90 Scheme':
      return [
        { sr: 1, milestone: 'On Booking', percentage: '10%' },
        { sr: 2, milestone: 'On Possession', percentage: '90%' },
      ];
    case 'Construction Linked Plan (CLP)':
      return [
        { sr: 1, milestone: 'On Booking', percentage: '10%' },
        { sr: 2, milestone: 'On Completion of Plinth', percentage: '10%' },
        { sr: 3, milestone: 'On Completion of 5th Floor Slab', percentage: '10%' },
        { sr: 4, milestone: 'On Completion of 10th Floor Slab', percentage: '10%' },
        { sr: 5, milestone: 'On Completion of Top Floor Slab', percentage: '10%' },
        { sr: 6, milestone: 'On Brickwork Completion', percentage: '10%' },
        { sr: 7, milestone: 'On Plastering Completion', percentage: '10%' },
        { sr: 8, milestone: 'On Fitout Completion', percentage: '10%' },
        { sr: 9, milestone: 'On OC Receipt', percentage: '10%' },
        { sr: 10, milestone: 'On Possession', percentage: '10%' },
      ];
    default:
      return [];
  }
};
