/**
 * Sober stroke-style icon set. All icons inherit `currentColor` and take
 * a className for sizing. No emoji — consistent 1.5px stroke geometry.
 */

type IconProps = { className?: string };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
};

export function ReelIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 9.5l4 2.5-4 2.5z" />
      <path d="M10 18.5h4" />
    </svg>
  );
}

export function TourismIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M8 3h8l-.6 5.4a3.5 3.5 0 0 1-6.8 0L8 3z" />
      <path d="M12 12v7" />
      <path d="M8.5 21h7" />
      <path d="M8 6.5h8" />
    </svg>
  );
}

export function DestinationIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M3 19l5.5-9 4 6 3-4 5.5 7H3z" />
      <circle cx="17.5" cy="6" r="2" />
    </svg>
  );
}

export function MappingIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
      <path d="M3 12l9 4.5 9-4.5" />
      <path d="M3 16.5L12 21l9-4.5" />
    </svg>
  );
}

export function EventIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="3.5" y="5" width="17" height="16" rx="2" />
      <path d="M3.5 9.5h17" />
      <path d="M8 3v4M16 3v4" />
      <path d="M12 12.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3L12 12.5z" />
    </svg>
  );
}

export function RetainerIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 3.5V8h-4.5" />
    </svg>
  );
}

export function MailIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function PinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg {...base} className={className} aria-hidden>
      <path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </svg>
  );
}

export const serviceIcons: Record<string, (p: IconProps) => React.ReactElement> = {
  reel: ReelIcon,
  tourism: TourismIcon,
  destination: DestinationIcon,
  mapping: MappingIcon,
  event: EventIcon,
  retainer: RetainerIcon,
};
