import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    const tooltipTimer = setTimeout(() => setTooltipOpen(true), 3000);
    const tooltipClose = setTimeout(() => setTooltipOpen(false), 7000);
    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
      clearTimeout(tooltipClose);
    };
  }, []);

  const whatsappUrl = 'https://wa.me/5592984526732?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.';

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {tooltipOpen && (
        <div className="flex items-center gap-2 bg-white text-black rounded-sm px-4 py-2 shadow-xl text-sm font-medium animate-fade-up visible max-w-[220px]">
          <span>Fale conosco agora!</span>
          <button onClick={() => setTooltipOpen(false)} className="text-zinc-400 hover:text-zinc-700">
            <X size={14} />
          </button>
        </div>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-200"
        style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
        aria-label="Falar pelo WhatsApp"
      >
        <MessageCircle size={26} fill="white" stroke="white" />
      </a>
    </div>
  );
}
