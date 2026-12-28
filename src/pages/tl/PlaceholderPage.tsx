import { useState } from 'react';
import TlLayout from '@/features/tl/components/TlLayout';
import type { TlNavId } from '@/features/tl/types/tl.types';

interface TlPlaceholderPageProps {
  activeNav: Exclude<TlNavId, 'dashboard'>;
  title: string;
  description: string;
}

const TlPlaceholderPage = ({
  activeNav,
  title,
  description,
}: TlPlaceholderPageProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <TlLayout
      activeNav={activeNav}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-2xs space-y-2">
        <h1 className="text-xl font-bold text-[#1E142D]">{title}</h1>
        <p className="text-sm text-gray-500">{description}</p>
      </div>

    </TlLayout>
  );
};

export default TlPlaceholderPage;
