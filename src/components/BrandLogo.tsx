import { BRAND } from '../data/tripvibeData';

interface BrandLogoProps {
  /** Place logo inside a clean white protective surface when rendered over dark navy backgrounds so the original navy wordmark remains 100% legible without altering the logo file. */
  onDark?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ onDark = false, className = '', size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-9' : size === 'lg' ? 'h-14' : 'h-11';

  return (
    <span
      className={`inline-flex items-center justify-center transition-all duration-300 ${
        onDark
          ? 'bg-white rounded-xl px-2.5 py-1 shadow-sm ring-1 ring-black/5'
          : 'bg-transparent px-0 py-0'
      } ${className}`}
    >
      <img
        src={BRAND.logoPath}
        alt="TripVibe — Your Trip. Your Vibe."
        className={`${heightClass} w-auto object-contain select-none`}
        draggable={false}
      />
    </span>
  );
}
