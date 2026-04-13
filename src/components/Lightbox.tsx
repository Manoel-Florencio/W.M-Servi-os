import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ images, currentIndex, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors bg-zinc-900/80 p-2 rounded-sm"
      >
        <X size={24} />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 text-white hover:text-yellow-400 transition-colors bg-zinc-900/80 p-3 rounded-sm"
      >
        <ChevronLeft size={28} />
      </button>

      <img
        src={images[currentIndex]}
        alt={`Obra ${currentIndex + 1}`}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 text-white hover:text-yellow-400 transition-colors bg-zinc-900/80 p-3 rounded-sm"
      >
        <ChevronRight size={28} />
      </button>

      <div className="absolute bottom-4 text-zinc-400 text-sm">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}
