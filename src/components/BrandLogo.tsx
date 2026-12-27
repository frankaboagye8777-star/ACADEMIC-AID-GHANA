interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';
  const primaryText = isDarkBg ? 'text-white' : 'text-[#0B3B2E]';
  const accentText = isDarkBg ? 'text-[#F59E0B]' : 'text-[#146B54]';
  const emblemBg = isDarkBg ? '#FFFFFF' : '#0B3B2E';
  const bookStroke = isDarkBg ? '#0B3B2E' : '#FFFFFF';
  const gold = '#F59E0B';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? '34' : '38'}
        height={compact ? '34' : '38'}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Crest Shield */}
        <rect x="2" y="2" width="44" height="44" rx="10" fill={emblemBg} />
        <rect x="4.5" y="4.5" width="39" height="39" rx="7.5" stroke={gold} strokeWidth="1.25" strokeOpacity="0.85" />
        {/* Graduation Cap */}
        <path
          d="M24 11L36.5 16.5L24 22L11.5 16.5L24 11Z"
          fill={gold}
        />
        <path
          d="M17.5 19.6V23.2C17.5 23.2 20.4 25.2 24 25.2C27.6 25.2 30.5 23.2 30.5 23.2V19.6"
          stroke={bookStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M35 17.5V23.5"
          stroke={gold}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="35" cy="24.5" r="1.3" fill={gold} />
        {/* Open Academic Book */}
        <path
          d="M12.5 29C15.5 28 19.8 28.4 24 31C28.2 28.4 32.5 28 35.5 29V36.5C32.2 35.5 28.2 35.9 24 38.2C19.8 35.9 15.8 35.5 12.5 36.5V29Z"
          stroke={bookStroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M24 31V38" stroke={gold} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className={`font-display font-bold tracking-tight ${compact ? 'text-[16px]' : 'text-[18px]'} leading-none ${primaryText}`}>
        Academic Aid <span className={accentText}>Ghana</span>
      </span>
    </span>
  );
}
