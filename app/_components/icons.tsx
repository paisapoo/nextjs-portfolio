type IconProps = { className?: string; size?: number };

export function ArrowRight({ className, size = 18 }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={2.4}
      strokeLinecap='round'
      strokeLinejoin='round'
      className={className}
    >
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  );
}

export function ServiceIcon({ name }: { name: string }) {
  const common = {
    width: 48,
    height: 48,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: '#141414',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'screens':
      return (
        <svg {...common}>
          <rect x='2' y='4' width='15' height='11' rx='1.5' />
          <path d='M6 19h7' />
          <rect x='16' y='9' width='6' height='11' rx='1.2' fill='#FFF8EE' />
        </svg>
      );
    case 'blocks':
      return (
        <svg {...common}>
          <rect x='3' y='3' width='8' height='8' rx='1.5' />
          <rect x='13' y='3' width='8' height='8' rx='1.5' fill='#FFF8EE' />
          <rect x='3' y='13' width='8' height='8' rx='1.5' fill='#FFF8EE' />
          <path d='M17 14v6M14 17h6' />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <path d='M8 8l-5 4 5 4' />
          <path d='M16 8l5 4-5 4' />
          <path d='M14 4l-4 16' />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx='9' cy='8' r='3.2' fill='#FFF8EE' />
          <circle cx='17' cy='9' r='2.6' />
          <path d='M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6' />
          <path d='M15.5 14.2c3 .2 5.5 2.6 5.5 5.8' />
        </svg>
      );
  }
}

export function Burst({ className }: { className?: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 100 100' className={className}>
      <path
        d='M50 0 L59 34 L95 22 L68 48 L100 70 L62 66 L56 100 L44 68 L8 84 L32 54 L0 30 L38 36 Z'
        fill='#FF8AD8'
        stroke='#141414'
        strokeWidth={2.5}
        strokeLinejoin='round'
      />
    </svg>
  );
}

export function Sparkle({ className, color = '#FFC21A' }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 24 24' className={className}>
      <path
        d='M12 0 C13 9 15 11 24 12 C15 13 13 15 12 24 C11 15 9 13 0 12 C9 11 11 9 12 0Z'
        fill={color}
      />
    </svg>
  );
}

export function Smiley({ className }: { className?: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 100 100' className={className}>
      <circle cx='50' cy='50' r='46' fill='#FFF8EE' stroke='#141414' strokeWidth={3} />
      <circle cx='36' cy='42' r='5' fill='#141414' />
      <circle cx='64' cy='42' r='5' fill='#141414' />
      <path d='M30 60 Q50 80 70 60' fill='none' stroke='#141414' strokeWidth={4} strokeLinecap='round' />
    </svg>
  );
}

export function Dashes({ className }: { className?: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 64 40' fill='none' stroke='#141414' strokeWidth={3} strokeLinecap='round' className={className}>
      <path d='M6 30 L18 8' />
      <path d='M28 34 L34 6' />
      <path d='M44 34 L58 14' />
    </svg>
  );
}
