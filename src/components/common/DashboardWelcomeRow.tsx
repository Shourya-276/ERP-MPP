import type { ReactNode } from 'react';
import WelcomeBanner, { type WelcomeBannerProps } from './WelcomeBanner';

interface DashboardWelcomeRowProps extends WelcomeBannerProps {
  calendar: ReactNode;
}

const DashboardWelcomeRow = ({
  calendar,
  ...bannerProps
}: DashboardWelcomeRowProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_270px] xl:grid-cols-[1fr_405px] gap-3 items-stretch mb-2 sm:mb-3">
      <div className="min-w-0 flex flex-col justify-end pt-4 sm:pt-6 lg:pt-0 lg:min-h-[235px]">
        <WelcomeBanner {...bannerProps} />
      </div>
      <div className="hidden lg:block min-w-0 h-[235px]">{calendar}</div>
    </div>
  );
};

export default DashboardWelcomeRow;
