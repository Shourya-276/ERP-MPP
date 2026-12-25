import { Award, CheckCircle2, DollarSign, Search, Star, TrendingUp, UserPlus } from 'lucide-react';
import { TL_RECENT_ACTIVITY, TL_TEAM_PROJECTS } from '../constants/tl.constants';
import type { TlTeamMember } from '../types/tl.types';

interface TlTeamDashboardProps {
  memberSearch: string;
  onMemberSearchChange: (val: string) => void;
  selectedProject: string;
  onSelectProject: (project: string) => void;
  members: TlTeamMember[];
}

const TlTeamDashboard = ({
  memberSearch,
  onMemberSearchChange,
  selectedProject,
  onSelectProject,
  members,
}: TlTeamDashboardProps) => {
  return (
    <div className="space-y-3">
      {/* Search Bar */}
      <div className="relative bg-white rounded-2xl border border-gray-100 shadow-2xs">
        <input
          type="text"
          aria-label="Search for team members"
          placeholder="Search for team members"
          value={memberSearch}
          onChange={(e) => onMemberSearchChange(e.target.value)}
          className="w-full h-11 pl-4 pr-11 rounded-2xl bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
        />
        <Search className="w-4 h-4 text-[#60337C] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] xl:grid-cols-[1fr_320px] gap-4 items-start">
        {/* Team Member Performance */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#1E142D]">Team Member Performance</h2>
              <p className="text-xs text-gray-400">Individual metrics and rankings</p>
            </div>
            <select
              aria-label="Filter team by project"
              value={selectedProject}
              onChange={(e) => onSelectProject(e.target.value)}
              className="h-9 px-3 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-200"
            >
              {TL_TEAM_PROJECTS.map((project) => (
                <option key={project} value={project}>
                  {project}
                </option>
              ))}
            </select>
          </div>

          <div className="max-h-[470px] overflow-y-auto pr-1.5 space-y-2.5">
            {members.length === 0 ? (
              <p className="py-10 text-center text-xs text-gray-400">
                No team members match your search.
              </p>
            ) : (
              members.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl border border-gray-100 bg-[#FAFAFC] hover:bg-[#FAF7FD] px-3.5 py-3 flex flex-wrap items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-[170px]">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-10 h-10 rounded-full object-cover border border-purple-100 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-[#1E142D]">{member.name}</p>
                        {member.isTopPerformer && (
                          <span className="w-4 h-4 rounded bg-orange-400 text-white inline-flex items-center justify-center">
                            <Award className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-400">{member.role}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5 flex-1 items-center text-center">
                    <div>
                      <p className="text-[10px] text-gray-400">Leads</p>
                      <p className="text-sm font-bold text-[#1E142D]">{member.leads}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Sales</p>
                      <p className="text-sm font-bold text-[#1E142D]">{member.sales}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Conversion</p>
                      <p className="text-sm font-bold text-[#1E142D]">{member.conversion}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Target</p>
                      <p className="text-sm font-bold text-[#1E142D]">{member.target}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Rating</p>
                      <p className="text-sm font-bold text-[#1E142D] inline-flex items-center gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {member.rating}
                      </p>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-600">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {member.growth}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Right Column: Top Performer & Recent Activity */}
        <div className="space-y-3">
          <div className="rounded-2xl p-4 bg-gradient-to-br from-[#BAE6FD] via-[#DBEAFE] to-[#BFDBFE] border border-[#93C5FD] shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B]">
              <Award className="w-4 h-4 text-[#0284C7]" />
              <span>Top Performer (Q1)</span>
            </div>

            <div className="rounded-xl bg-white/55 px-3 py-2.5 flex items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&fit=crop&q=80"
                alt="Rohan Mehta"
                className="w-10 h-10 rounded-full object-cover border border-white"
              />
              <div>
                <p className="text-sm font-bold text-[#1E142D]">Rohan Mehta</p>
                <p className="text-[11px] text-gray-600">18 Sales this month</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/55 px-3 py-2.5">
                <p className="text-xl font-extrabold text-[#1E142D]">45</p>
                <p className="text-[11px] text-gray-600">Total Bookings</p>
              </div>
              <div className="rounded-xl bg-white/55 px-3 py-2.5">
                <p className="text-xl font-extrabold text-[#1E142D]">98%</p>
                <p className="text-[11px] text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-4 bg-white border border-gray-100 shadow-2xs space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#1E142D]">Recent Activity</h3>
                <p className="text-[11px] text-gray-400">Live updates from your team</p>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
            </div>

            <div className="max-h-[290px] overflow-y-auto pr-1 space-y-3">
              {TL_RECENT_ACTIVITY.map((act) => (
                <div key={act.id} className="flex items-start gap-2.5 pb-2.5 border-b border-gray-100 last:border-b-0">
                  <div className="w-8 h-8 rounded-full bg-[#F5F3FF] flex items-center justify-center shrink-0">
                    {act.type === 'sale' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    {act.type === 'payment' && <DollarSign className="w-4 h-4 text-sky-500" />}
                    {act.type === 'member' && <UserPlus className="w-4 h-4 text-purple-600" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#1E142D] truncate">{act.title}</p>
                      <span className="text-[10px] text-gray-400 shrink-0">{act.timeAgo}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 leading-snug">{act.description}</p>
                    {act.amountText && (
                      <p className="text-xs font-bold text-emerald-600 mt-0.5">{act.amountText}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TlTeamDashboard;
