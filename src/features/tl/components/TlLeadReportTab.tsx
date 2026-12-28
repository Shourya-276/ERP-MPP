import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TL_LEAD_REPORT_SOURCES } from '../constants/tlLeads.constants';

const TlLeadReportTab = () => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#1E142D]">Lead Conversion Report</h2>
            <p className="text-xs text-gray-400">Source-wise lead generation &amp; conversion</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#EFE6FA] text-[#60337C] text-xs font-bold">
            Total: 195 Leads
          </span>
        </div>

        <div className="h-64 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TL_LEAD_REPORT_SOURCES} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="source" tick={{ fontSize: 12, fill: '#475569' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Bar dataKey="total" name="Total Leads" fill="#93C5FD" radius={[5, 5, 0, 0]} />
              <Bar dataKey="converted" name="Converted" fill="#6EE7B7" radius={[5, 5, 0, 0]} />
              <Bar dataKey="pending" name="Pending" fill="#C4B5FD" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-2xs overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FDF8FC] border-b border-gray-100 text-[13px] font-bold text-[#4A1D59]">
            <tr>
              <th className="py-3 px-4">Source</th>
              <th className="py-3 px-4">Total Leads</th>
              <th className="py-3 px-4">Converted</th>
              <th className="py-3 px-4">Pending Follow-Up</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {TL_LEAD_REPORT_SOURCES.map((row) => (
              <tr key={row.source} className="hover:bg-[#FAF7FD]/60">
                <td className="py-3 px-4 font-semibold text-[#1E142D]">{row.source}</td>
                <td className="py-3 px-4 text-gray-700">{row.total}</td>
                <td className="py-3 px-4 font-bold text-emerald-600">{row.converted}</td>
                <td className="py-3 px-4 text-gray-600">{row.pending}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TlLeadReportTab;
