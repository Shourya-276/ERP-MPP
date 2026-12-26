import { useState } from 'react';
import { ChevronRight, Filter, X } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import {
  TL_FOLLOWUP_BREAKDOWN,
  TL_LEAD_ENGAGEMENT_BREAKDOWN,
  TL_SITE_VISIT_BREAKDOWN,
} from '../constants/tl.constants';
import type { TlDrillDownType, TlSiteVisitFilter } from '../types/tl.types';

interface TlDrillDownModalProps {
  activeType: TlDrillDownType | null;
  onClose: () => void;
}

const TITLES: Record<TlDrillDownType, string> = {
  'follow-ups': 'Follow-Ups',
  'site-visits': 'Site Visits',
  'lead-engagement': 'Lead Engagement',
};

const VISIT_FILTERS: TlSiteVisitFilter[] = ['All', 'Today', 'Next 3 Days', 'Missed Only'];

const TlDrillDownModal = ({ activeType, onClose }: TlDrillDownModalProps) => {
  const [visitFilter, setVisitFilter] = useState<TlSiteVisitFilter>('All');

  if (!activeType) return null;

  const filteredVisits =
    visitFilter === 'All'
      ? TL_SITE_VISIT_BREAKDOWN
      : TL_SITE_VISIT_BREAKDOWN.filter((row) => row.bucket === visitFilter);

  return (
    <Dialog open={Boolean(activeType)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-2xl border border-gray-200 [&>button]:hidden">
        <div className="bg-gradient-to-r from-[#2D1B4E] to-[#4A3066] px-6 py-4 flex items-center justify-between text-white">
          <div>
            <DialogTitle className="text-base font-bold">{TITLES[activeType]}</DialogTitle>
            <p className="text-xs text-white/75 mt-0.5">Executive-wise breakdown</p>
          </div>
          <button
            type="button"
            aria-label="Close breakdown"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 bg-white space-y-4">
          {activeType === 'site-visits' && (
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-gray-500 mr-1" />
              {VISIT_FILTERS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setVisitFilter(chip)}
                  className={cn(
                    'px-3 py-1 rounded-lg text-xs font-semibold border transition-colors',
                    visitFilter === chip
                      ? 'bg-[#60337C] text-white border-[#60337C]'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  )}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          <div className="border border-gray-100 rounded-xl overflow-x-auto">
            {activeType === 'follow-ups' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FDF8FC] text-[#4A1D59]">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Executive</th>
                    <th className="py-2.5 px-4 font-bold">Total Follow-Ups</th>
                    <th className="py-2.5 px-4 font-bold text-center">Missed</th>
                    <th className="py-2.5 px-4 font-bold text-center">Today</th>
                    <th className="py-2.5 px-4 font-bold text-center">Upcoming</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {TL_FOLLOWUP_BREAKDOWN.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 px-4 font-semibold text-gray-800">{row.executive}</td>
                      <td className="py-3 px-4 text-gray-600">{row.totalFollowUps}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold">
                          {row.missed}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-emerald-600">{row.today}</td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-800">{row.upcoming}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeType === 'site-visits' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FDF8FC] text-[#4A1D59]">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Executive</th>
                    <th className="py-2.5 px-4 font-bold">Assigned</th>
                    <th className="py-2.5 px-4 font-bold text-center">Completed</th>
                    <th className="py-2.5 px-4 font-bold text-center">Missed</th>
                    <th className="py-2.5 px-4 font-bold text-center">Upcoming</th>
                    <th className="py-2.5 px-4 font-bold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredVisits.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 px-4 font-semibold text-gray-800">{row.executive}</td>
                      <td className="py-3 px-4 text-gray-600">{row.assigned}</td>
                      <td className="py-3 px-4 text-center font-bold text-emerald-600">{row.completed}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold">
                          {row.missed}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-800">{row.upcoming}</td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => toast.info(`Viewing site visits for ${row.executive}`)}
                          className="inline-flex items-center gap-0.5 text-[#60337C] font-semibold hover:underline"
                        >
                          View <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeType === 'lead-engagement' && (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FDF8FC] text-[#4A1D59]">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Executive</th>
                    <th className="py-2.5 px-4 font-bold">Fresh (0-3)</th>
                    <th className="py-2.5 px-4 font-bold">Callback (4-7)</th>
                    <th className="py-2.5 px-4 font-bold">Cold (8+)</th>
                    <th className="py-2.5 px-4 font-bold">Total</th>
                    <th className="py-2.5 px-4 font-bold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {TL_LEAD_ENGAGEMENT_BREAKDOWN.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 px-4 font-semibold text-gray-800">{row.executive}</td>
                      <td className="py-3 px-4 font-bold text-emerald-600">{row.fresh}</td>
                      <td className="py-3 px-4 font-bold text-orange-500">{row.callback}</td>
                      <td className="py-3 px-4 text-gray-500">{row.cold}</td>
                      <td className="py-3 px-4 font-bold text-gray-900">{row.total}</td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => toast.info(`Viewing unengaged leads for ${row.executive}`)}
                          className="inline-flex items-center gap-0.5 text-[#60337C] font-semibold hover:underline"
                        >
                          View <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TlDrillDownModal;
