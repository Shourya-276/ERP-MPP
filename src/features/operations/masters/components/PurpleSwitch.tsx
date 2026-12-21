import { cn } from '@/lib/utils';

interface PurpleSwitchProps {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}

const PurpleSwitch = ({ checked, onChange, ariaLabel }: PurpleSwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={cn(
      'w-9 h-5 rounded-full p-0.5 transition-colors flex items-center shrink-0',
      checked ? 'bg-[#60337C] justify-end' : 'bg-gray-300 justify-start'
    )}
  >
    <span className="w-4 h-4 rounded-full bg-white shadow-2xs" />
  </button>
);

export default PurpleSwitch;
