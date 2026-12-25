import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export const AmkpLogo: React.FC<LogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 24 : 28;

  return (
    <span className="inline-flex items-center gap-2 select-none shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isLight ? '#16a765' : '#16a765'}
        />
        <path
          d="M7.5 22.5L15.1 8.5C15.5 7.75 16.5 7.75 16.9 8.5L24.5 22.5H20.3L16 14.3L11.7 22.5H7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M12.5 22.5L16 16.8L19.5 22.5H12.5Z"
          fill="#3ED68E"
        />
      </svg>
      <span
        className={`tracking-[-0.035em] font-medium whitespace-nowrap ${
          size === 'sm' ? 'text-[16px]' : 'text-[18px]'
        } ${isLight ? 'text-white' : 'text-[#1c1f1e]'}`}
      >
        AMKP <span className={isLight ? 'text-white/80 font-normal' : 'text-[#5f6563] font-normal'}>Exhibition</span>
      </span>
    </span>
  );
};
