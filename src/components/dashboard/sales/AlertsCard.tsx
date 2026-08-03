import React from 'react';
import { UserPlus, CreditCard, ChevronRight } from 'lucide-react';

interface AlertItemProps {
  icon: React.ReactNode;
  label: string;
  count: number;
}

const AlertItem: React.FC<AlertItemProps> = ({ icon, label, count }) => (
  <div className="bg-white/80 backdrop-blur-xs rounded-xl p-2.5 flex items-center justify-between shadow-2xs border border-red-100/80 transition-all hover:bg-white hover:shadow-xs">
    <div className="flex items-center gap-2.5 flex-1 min-w-0">
      <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-red-100/80 text-red-500">
        {icon}
      </div>
      <span className="text-xs font-bold text-gray-800 leading-tight">{label}</span>
    </div>
    <div className="flex items-center gap-0.5 shrink-0 ml-2">
      <span className="text-lg font-extrabold text-red-600">{count}</span>
      <ChevronRight className="w-4 h-4 text-red-500" />
    </div>
  </div>
);

const AlertsCard: React.FC = () => {
  return (
    <div
      className="rounded-3xl p-4 shadow-2xs flex flex-col justify-between h-full border border-red-200/50"
      style={{
        background: 'linear-gradient(135deg, #FEE2E2 0%, #FFF1F1 100%)',
      }}
    >
      <div>
        <h3 className="text-sm font-extrabold text-gray-900 mb-2.5">Alerts</h3>

        <div className="space-y-2">
          <AlertItem
            icon={<UserPlus className="w-4 h-4" />}
            label="Pending Registrations"
            count={20}
          />
          <AlertItem
            icon={<CreditCard className="w-4 h-4" />}
            label="Pending Payments"
            count={8}
          />
        </div>
      </div>
    </div>
  );
};

export default AlertsCard;
