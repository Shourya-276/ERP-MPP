export interface PaymentMilestone {
  id: string;
  name: string;
  percentage: string;
  linkedStage?: string;
}

export interface PaymentScheme {
  id: string;
  title: string;
  isClp?: boolean;
  milestones: PaymentMilestone[];
}

export interface ProjectAveragesState {
  actualAverage: string;
  developerAverage: string;
  unsoldCarpetAreaAvg: string;
}

export interface ProjectFinancialsState {
  schemes: PaymentScheme[];
  averages: ProjectAveragesState;
}

const CLP_SLAB_MILESTONES: PaymentMilestone[] = Array.from(
  { length: 10 },
  (_, i) => {
    const num = i + 1;
    const suffix =
      num === 1 ? 'st' : num === 2 ? 'nd' : num === 3 ? 'rd' : 'th';
    return {
      id: `clp-slab-${num}`,
      name: `On Completion of ${num}${suffix} Slab`,
      percentage: '1.00',
      linkedStage: 'Plinth Level',
    };
  }
);

export const INITIAL_PAYMENT_SCHEMES: PaymentScheme[] = [
  {
    id: 'scheme-20-80',
    title: '20-80 Scheme',
    milestones: [
      { id: '20-80-1', name: 'On Booking', percentage: '20.00' },
      { id: '20-80-2', name: 'On Possession', percentage: '80.00' },
    ],
  },
  {
    id: 'scheme-25-25-25-25',
    title: '25-25-25-25 Scheme',
    milestones: [
      { id: '25-1', name: 'On Booking', percentage: '25.00' },
      { id: '25-2', name: 'Within 90 days of Booking', percentage: '25.00' },
      { id: '25-3', name: 'On Structural Completion', percentage: '25.00' },
      { id: '25-4', name: 'On Possession', percentage: '25.00' },
    ],
  },
  {
    id: 'scheme-10-90',
    title: '10-90 Scheme',
    milestones: [
      { id: '10-90-1', name: 'On Booking', percentage: '10.00' },
      { id: '10-90-2', name: 'On Possession', percentage: '90.00' },
    ],
  },
  {
    id: 'scheme-clp',
    title: 'Construction Linked Plan (CLP)',
    isClp: true,
    milestones: [
      {
        id: 'clp-booking',
        name: 'On Booking',
        percentage: '10.00',
        linkedStage: 'On Booking',
      },
      {
        id: 'clp-reg',
        name: 'On Registration of Sale Agreement',
        percentage: '20.00',
        linkedStage: 'Foundation Complete',
      },
      {
        id: 'clp-plinth',
        name: 'On Completion of Plinth',
        percentage: '15.00',
        linkedStage: 'Plinth Level',
      },
      ...CLP_SLAB_MILESTONES,
      {
        id: 'clp-terrace',
        name: 'On Completion of Terrace',
        percentage: '1.50',
        linkedStage: 'Terrace',
      },
      {
        id: 'clp-brick',
        name: 'On Completion of Brick Work',
        percentage: '1.50',
        linkedStage: 'Brick Work',
      },
      {
        id: 'clp-plaster',
        name: 'On Completion of Internal Plaster Work',
        percentage: '1.00',
        linkedStage: 'Internal Plaster Work',
      },
      {
        id: 'clp-flooring',
        name: 'On Completion of Flooring',
        percentage: '1.00',
        linkedStage: 'Flooring',
      },
      {
        id: 'clp-stair',
        name: 'On Completion of Stair Case / Lift Well',
        percentage: '1.00',
        linkedStage: 'Stair Case/Lift Well',
      },
      {
        id: 'clp-ugtank',
        name: 'On Completion of UG Tank',
        percentage: '1.50',
        linkedStage: 'UG Tank',
      },
      {
        id: 'clp-electrical',
        name: 'On Completion of Electrical Fittings',
        percentage: '1.00',
        linkedStage: 'Electrical Fittings',
      },
      {
        id: 'clp-fire',
        name: 'On Completion of Fire Fittings',
        percentage: '1.00',
        linkedStage: 'Fire Fittings',
      },
      {
        id: 'clp-lift',
        name: 'On Completion of Lift',
        percentage: '1.00',
        linkedStage: 'Lift',
      },
      {
        id: 'clp-sanitary',
        name: 'On Completion of Sanitary Fittings',
        percentage: '1.00',
        linkedStage: 'Sanitary Fittings',
      },
      {
        id: 'clp-possession',
        name: 'On Possession (After OC Certificate)',
        percentage: '2.50',
        linkedStage: 'Possession',
      },
    ],
  },
];

export const INITIAL_PROJECT_FINANCIALS: ProjectFinancialsState = {
  schemes: INITIAL_PAYMENT_SCHEMES,
  averages: {
    actualAverage: '0.00',
    developerAverage: '0.00',
    unsoldCarpetAreaAvg: '0.00',
  },
};
