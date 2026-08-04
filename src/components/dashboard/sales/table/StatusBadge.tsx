import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
  variant?: 'lead' | 'report' | 'payment' | 'registration';
}

export const getLeadStatusColor = (status: string) => {
  switch (status) {
    case 'Hot': return 'bg-[#FF6B6B]';
    case 'Warm': return 'bg-[#FFB347]';
    case 'Cold': return 'bg-[#89CFF0]';
    case 'Lost': return 'bg-[#C0C0C0]';
    case 'Ready To Revisit': return 'bg-[#4CAF50]';
    default: return 'bg-gray-100';
  }
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className, variant = 'lead' }) => {
  if (variant === 'report') {
    if (status === 'Booked') {
      return (
        <div className="flex justify-center">
          <Badge className={cn("bg-green-50 text-green-600 border-green-100 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider", className)}>
            Booked
          </Badge>
        </div>
      );
    }
    return (
      <div className="flex justify-center">
        <Badge variant="outline" className={cn("bg-white text-yellow-600 border-yellow-200 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm shadow-yellow-50", className)}>
          Hold
        </Badge>
      </div>
    );
  }

  if (variant === 'payment') {
    return (
      <div className="flex justify-center">
        <Badge className={cn("bg-green-100 text-green-600 border-green-200 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-wider", className)}>
          {status}
        </Badge>
      </div>
    );
  }

  if (variant === 'registration') {
    return (
      <div className="flex justify-center">
        <Badge className={cn(
          "px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-wider",
          status === 'Registered' ? "bg-green-100 text-green-600 border-green-200" : "bg-orange-100 text-orange-600 border-orange-200",
          className
        )}>
          {status}
        </Badge>
      </div>
    );
  }

  // Default lead status badge (used by Leads, Site Visit, Revisit)
  return (
    <div className="flex justify-center">
      <Badge className={cn(
        `${getLeadStatusColor(status)} text-white px-5 py-1 rounded-[12px] text-[10px] font-black uppercase tracking-wider border-none shadow-md shadow-gray-200/50 w-[140px] justify-center whitespace-nowrap`,
        className
      )}>
        {status}
      </Badge>
    </div>
  );
};

export default StatusBadge;
