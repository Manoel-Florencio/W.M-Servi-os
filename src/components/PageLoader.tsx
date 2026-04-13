import { useState, useEffect } from 'react';

export default function PageLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className="page-loader fixed inset-0 z-[200] bg-zinc-950 flex flex-col items-center justify-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <svg viewBox="0 0 60 60" className="w-16 h-16" fill="none">
          <rect x="4" y="20" width="52" height="38" rx="1" fill="#FFC107" />
          <rect x="10" y="26" width="12" height="12" rx="1" fill="#0D0D0D" />
          <rect x="24" y="26" width="12" height="12" rx="1" fill="#0D0D0D" />
          <rect x="38" y="26" width="12" height="12" rx="1" fill="#0D0D0D" />
          <rect x="22" y="40" width="16" height="18" rx="1" fill="#0D0D0D" />
          <polygon points="30,2 6,20 54,20" fill="#FFC107" />
        </svg>
        <div className="text-center">
          <span className="font-black text-2xl text-yellow-400" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            W.M
          </span>
          <span className="font-bold text-xs text-white tracking-[0.2em] block" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            SERVIÇOS
          </span>
        </div>
      </div>
      <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <div className="loader-bar h-full bg-yellow-400 rounded-full" />
      </div>
      <p className="text-zinc-500 text-xs tracking-widest uppercase">Carregando...</p>
    </div>
  );
}
