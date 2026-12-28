import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TL_SITE_VISIT_REPORT_EXECS } from '../constants/tlSiteVisit.constants';

const TlSiteVisitReportTab = () => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#1E142D]">
              Executive Site Visit Report
            </h2>
            <p className="text-xs text-gray-400">
              Scheduled, completed, missed, and revisit conversions
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#EFE6FA] text-[#60337C] text-xs font-bold">
            Total Scheduled: 40
          </span>
        </div>

        <div className="h-64 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={TL_SITE_VISIT_REPORT_EXECS}
              margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="executive" tick={{ fontSize: 12, fill: '#475569' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Bar dataKey="scheduled" name="Scheduled" fill="#93C5FD" radius={[5, 5, 0, 0]} />
              <Bar dataKey="completed" name="Completed" fill="#6EE7B7" radius={[5, 5, 0, 0]} />
              <Bar dataKey="missed" name="Missed" fill="#FD7474" radius={[5, 5, 0, 0]} />
              <Bar dataKey="converted" name="Revisit" fill="#C4B5FD" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FDF8FC] border-b border-gray-100 text-[13px] font-bold text-[#4A1D59]">
            <tr>
              <th className="py-3 px-4">Executive</th>
              <th className="py-3 px-4">Scheduled</th>
              <th className="py-3 px-4">Completed</th>
              <th className="py-3 px-4">Missed</th>
              <th className="py-3 px-4">Converts to Revisit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {TL_SITE_VISIT_REPORT_EXECS.map((row) => (
              <tr key={row.executive} className="hover:bg-[#FAF7FD]/60">
                <td className="py-3 px-4 font-semibold text-[#1E142D]">{row.executive}</td>
                <td className="py-3 px-4 text-gray-700">{row.scheduled}</td>
                <td className="py-3 px-4 font-bold text-emerald-600">{row.completed}</td>
                <td className="py-3 px-4 font-bold text-red-500">{row.missed}</td>
                <td className="py-3 px-4 font-semibold text-[#60337C]">{row.converted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TlSiteVisitReportTab;
