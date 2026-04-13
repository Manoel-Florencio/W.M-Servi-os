interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export default function Logo({ size = 'md', variant = 'light' }: LogoProps) {
  const sizes = {
    sm: { container: 'h-8', text: 'text-xs', wm: 'text-xl' },
    md: { container: 'h-10', text: 'text-xs', wm: 'text-2xl' },
    lg: { container: 'h-14', text: 'text-sm', wm: 'text-3xl' },
  };

  const s = sizes[size];
  const textColor = variant === 'light' ? '#FFFFFF' : '#0D0D0D';
  const accentColor = '#FFC107';

  return (
    <div className={`flex items-center gap-2 ${s.container}`}>
      <svg viewBox="0 0 48 52" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="16" width="44" height="34" rx="1" fill={accentColor} />
        <rect x="8" y="22" width="10" height="10" rx="1" fill={textColor === '#FFFFFF' ? '#0D0D0D' : '#1F1F1F'} />
        <rect x="20" y="22" width="8" height="10" rx="1" fill={textColor === '#FFFFFF' ? '#0D0D0D' : '#1F1F1F'} />
        <rect x="30" y="22" width="10" height="10" rx="1" fill={textColor === '#FFFFFF' ? '#0D0D0D' : '#1F1F1F'} />
        <rect x="18" y="34" width="12" height="16" rx="1" fill={textColor === '#FFFFFF' ? '#0D0D0D' : '#1F1F1F'} />
        <polygon points="24,0 4,16 44,16" fill={accentColor} />
        <line x1="24" y1="0" x2="24" y2="16" stroke={textColor === '#FFFFFF' ? '#0D0D0D' : '#1F1F1F'} strokeWidth="1" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-black tracking-tight ${s.wm}`}
          style={{ fontFamily: 'Montserrat, sans-serif', color: accentColor, lineHeight: 1 }}
        >
          W.M
        </span>
        <span
          className={`font-bold tracking-widest ${s.text}`}
          style={{ fontFamily: 'Montserrat, sans-serif', color: textColor, lineHeight: 1.4, letterSpacing: '0.15em' }}
        >
          SERVIÇOS
        </span>
      </div>
    </div>
  );
}
