import {
  Bot,
  Building2,
  Facebook,
  Footprints,
  Globe,
  Handshake,
  Home,
  MessageCircle,
  Search,
  Share2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  LeadSourceGroup,
  LeadSourceIconKey,
} from '@/features/presales/types/presales.types';

interface PreSalesLeadsBySourceProps {
  groups: LeadSourceGroup[];
}

const SOURCE_ICON_MAP: Record<
  LeadSourceIconKey,
  { icon: typeof Facebook; style: string }
> = {
  facebook: { icon: Facebook, style: 'bg-indigo-50 text-indigo-600' },
  'google-ads': { icon: Search, style: 'bg-blue-50 text-blue-600' },
  whatsapp: { icon: MessageCircle, style: 'bg-emerald-50 text-emerald-600' },
  '99acres': { icon: Building2, style: 'bg-amber-50 text-amber-600' },
  housing: { icon: Home, style: 'bg-purple-50 text-purple-600' },
  'ai-calling': { icon: Bot, style: 'bg-violet-50 text-violet-600' },
  'walk-in': { icon: Footprints, style: 'bg-orange-50 text-orange-600' },
  'channel-partner': { icon: Handshake, style: 'bg-sky-50 text-sky-600' },
  website: { icon: Globe, style: 'bg-rose-50 text-rose-500' },
  referral: { icon: Share2, style: 'bg-teal-50 text-teal-600' },
};

const PreSalesLeadsBySource = ({ groups }: PreSalesLeadsBySourceProps) => {
  return (
    <section className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-2xs space-y-4">
      <h2 className="text-sm sm:text-base font-bold text-gray-900">
        Leads by Source
      </h2>

      {groups.length === 0 ? (
        <p className="text-xs text-gray-500 py-6 text-center">
          No lead sources match your search query.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {groups.map((group) => (
            <div key={group.id} className="space-y-2.5">
              <h3 className="text-xs font-semibold text-gray-500 underline underline-offset-4">
                {group.title}
              </h3>

              <div className="space-y-2.5">
                {group.items.map((item) => {
                  const meta = SOURCE_ICON_MAP[item.iconKey];
                  const Icon = meta.icon;

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl px-3.5 py-2.5 border border-gray-100 shadow-2xs flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                            meta.style
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-gray-800 truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            {item.shareText}
                          </p>
                        </div>
                      </div>

                      <span className="text-sm font-extrabold text-gray-900 shrink-0">
                        {item.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PreSalesLeadsBySource;
