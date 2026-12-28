import {
  CircleDollarSign,
  CreditCard,
  FileText,
  Maximize2,
  RotateCcw,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { TL_KPI_ITEMS } from '../constants/tl.constants';
import type { TlKpiItem } from '../types/tl.types';
import TlDateFilter from './TlDateFilter';

const TONE_MAP: Record<TlKpiItem['tone'], { bg: string; icon: typeof CircleDollarSign }> = {
  lime: { bg: 'bg-[#A3CF32]', icon: CircleDollarSign },
  yellow: { bg: 'bg-[#F8DC68] text-[#854D0E]', icon: Maximize2 },
  amber: { bg: 'bg-[#CC844D]', icon: Wallet },
  orange: { bg: 'bg-[#F89A5B]', icon: FileText },
  teal: { bg: 'bg-[#57C5B6]', icon: CreditCard },
  red: { bg: 'bg-[#F86262]', icon: XCircle },
  blue: { bg: 'bg-[#86B3F9]', icon: TrendingUp },
  mint: { bg: 'bg-[#7BE3B5]', icon: Users },
  purple: { bg: 'bg-[#C49CF8]', icon: RotateCcw },
};

const TlKpiGrid = () => {
  return (
    <div className="space-y-3">
      {/* Context Bar */}
      <div className="bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 flex-1 min-w-0">
          <div className="sm:border-r sm:border-gray-100 sm:pr-4">
            <p className="text-[11px] font-medium text-[#A18BB8]">Location</p>
            <p className="text-sm sm:text-base font-bold text-[#1E142D]">Chembur</p>
          </div>
          <div className="sm:border-r sm:border-gray-100 sm:pr-4">
            <p className="text-[11px] font-medium text-[#A18BB8]">Project</p>
            <p className="text-sm sm:text-base font-bold text-[#1E142D]">Swastik</p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-[#A18BB8]">Project Name</p>
            <p className="text-sm sm:text-base font-bold text-[#1E142D] truncate">
              Swastik Legacy
            </p>
          </div>
        </div>
        <TlDateFilter />
      </div>

      {/* 3x3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {TL_KPI_ITEMS.map((item) => {
          const style = TONE_MAP[item.tone];
          const Icon = style.icon;
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl px-4 py-3.5 border border-gray-100 shadow-2xs flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-lg sm:text-xl font-extrabold text-[#1E142D] leading-tight">
                    {item.value}
                  </span>
                  {item.subValue && (
                    <span className="text-xs font-semibold text-gray-500">
                      {item.subValue}
                    </span>
                  )}
                  <span
                    className={cn(
                      'text-[10px] font-semibold',
                      item.isPositive ? 'text-emerald-600' : 'text-red-500'
                    )}
                  >
                    {item.trend}
                  </span>
                </div>

                <p className="text-sm font-bold text-[#1E142D] truncate">{item.label}</p>

                {item.hasViewMore && (
                  <button
                    type="button"
                    onClick={() => toast.info(`${item.label}: ${item.value} (${item.trend})`)}
                    className="text-[11px] font-semibold text-[#60337C] underline underline-offset-2 hover:text-[#3D1D52]"
                  >
                    View More
                  </button>
                )}
              </div>

              <div
                className={cn(
                  'w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xs',
                  style.bg
                )}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TlKpiGrid;
