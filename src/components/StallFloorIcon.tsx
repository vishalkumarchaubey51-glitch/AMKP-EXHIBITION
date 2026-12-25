import React from 'react';

interface StallFloorIconProps {
  type: 'inline-booth' | 'corner-booth' | 'peninsula-booth' | 'island-booth' | 'kiosks-and-pop-ups' | string;
}

/** Minimal top-down exhibition floor-plan icon matching reference Stall Types grid */
export const StallFloorIcon: React.FC<StallFloorIconProps> = ({ type }) => {
  switch (type) {
    case 'inline-booth':
      return (
        <svg width="48" height="48" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <rect x="10" y="16" width="36" height="24" rx="2" fill="#f2f1ec" />
          <path d="M10 40V16H46V40" stroke="#1c1f1e" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M10 40H46" stroke="#16a765" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="28" cy="46" r="2" fill="#16a765" />
        </svg>
      );
    case 'corner-booth':
      return (
        <svg width="48" height="48" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="36" height="28" rx="2" fill="#f2f1ec" />
          <path d="M10 42V14H46" stroke="#1c1f1e" strokeWidth="2.6" strokeLinecap="square" />
          <path d="M46 14V42H10" stroke="#16a765" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="28" cy="48" r="2" fill="#16a765" />
          <circle cx="51" cy="28" r="2" fill="#16a765" />
        </svg>
      );
    case 'peninsula-booth':
      return (
        <svg width="48" height="48" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="36" height="28" rx="2" fill="#f2f1ec" />
          <path d="M10 14H46" stroke="#1c1f1e" strokeWidth="2.8" strokeLinecap="square" />
          <path d="M10 14V42H46V14" stroke="#16a765" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="28" cy="48" r="2" fill="#16a765" />
          <circle cx="5" cy="28" r="2" fill="#16a765" />
          <circle cx="51" cy="28" r="2" fill="#16a765" />
        </svg>
      );
    case 'island-booth':
      return (
        <svg width="48" height="48" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <rect x="12" y="12" width="32" height="32" rx="3" fill="#f2f1ec" stroke="#16a765" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="21" y="21" width="14" height="14" rx="2" fill="#1c1f1e" />
          <circle cx="28" cy="6" r="2" fill="#16a765" />
          <circle cx="28" cy="50" r="2" fill="#16a765" />
          <circle cx="6" cy="28" r="2" fill="#16a765" />
          <circle cx="50" cy="28" r="2" fill="#16a765" />
        </svg>
      );
    default:
      return (
        <svg width="48" height="48" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="16" fill="#f2f1ec" stroke="#16a765" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="20" y="22" width="16" height="12" rx="2" stroke="#1c1f1e" strokeWidth="2.4" fill="#fff" />
          <circle cx="28" cy="28" r="2.2" fill="#16a765" />
        </svg>
      );
  }
};
