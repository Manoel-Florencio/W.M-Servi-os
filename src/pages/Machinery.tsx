import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mountain, Truck, Building2, Wrench, Eye, Grid2x2, X } from 'lucide-react';
import Lightbox from '../components/Lightbox';
// Imagens da Galeria de Obras — edite src/data/galleryImages.ts para gerenciar fotos
import { galleryImages } from '../data/galleryImages';
// Equipamentos — edite src/data/machines.ts para adicionar/remover equipamentos
import { machines } from '../data/machines';

type Page = 'home' | 'machinery' | 'contact';

interface MachineryProps {
  onNavigate: (page: Page) => void;
}

const servicosList = [
  { icon: <Mountain size={24} />, title: 'Terraplanagem', items: ['Corte e aterro de terra', 'Nivelamento de terrenos', 'Preparação de áreas para construção', 'Conformação de taludes'] },
  { icon: <Truck size={24} />, title: 'Transporte de Materiais', items: ['Areia, brita e cascalho', 'Solo e aterro', 'Entulho e resíduos', 'Materiais de construção em geral'] },
  { icon: <Building2 size={24} />, title: 'Engenharia Civil', items: ['Obras de infraestrutura', 'Fundações e bases', 'Estruturas de contenção', 'Serviços de drenagem'] },
  { icon: <Wrench size={24} />, title: 'Locação de Máquinas', items: ['Com operador qualificado', 'Escavadeiras e tratores', 'Caminhões e rolos', 'Contratos mensais ou por hora'] },
];

export default function Machinery({ onNavigate }: MachineryProps) {
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [galleryStart, setGalleryStart] = useState(0);
  const [isGalleryVisible, setIsGalleryVisible] = useState(true);
  const [showAllWorks, setShowAllWorks] = useState(false);

  // Ajuste aqui quantas imagens aparecem ao mesmo tempo na secao principal.
  const visibleGalleryCount = 6;
  // Ajuste aqui o tempo da rotacao automatica (em milissegundos).
  const galleryRotationInterval = 7000;
  const galleryFadeDuration = 450;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );

    const el = sectionsRef.current;
    if (el) {
      el.querySelectorAll('.animate-fade-up, .animate-fade-left, .animate-fade-right').forEach((t) => {
        observer.observe(t);
      });
    }

    return () => observer.disconnect();
  }, []);

  const openLightbox = (i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  useEffect(() => {
    if (galleryImages.length <= visibleGalleryCount) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setIsGalleryVisible(false);

      window.setTimeout(() => {
        setGalleryStart((prev) => (prev + visibleGalleryCount) % galleryImages.length);
        setIsGalleryVisible(true);
      }, galleryFadeDuration);
    }, galleryRotationInterval);

    return () => window.clearInterval(interval);
  }, [galleryFadeDuration, galleryRotationInterval, visibleGalleryCount]);

  const visibleGalleryImages = Array.from({ length: Math.min(visibleGalleryCount, galleryImages.length) }, (_, index) => {
    const realIndex = (galleryStart + index) % galleryImages.length;
    return {
      ...galleryImages[realIndex],
      index: realIndex,
    };
  });

  const navigateTo = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={sectionsRef}>
      {/* PAGE HERO */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920')` }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(13,13,13,0.85)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="animate-fade-up section-tag justify-center">
            <span className="h-px w-6 bg-yellow-400 inline-block" />
            W.M Serviços
            <span className="h-px w-6 bg-yellow-400 inline-block" />
          </p>
          <h1
            className="animate-fade-up delay-100 text-5xl md:text-6xl font-black text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Maquinário <span className="text-yellow-400">&</span> Obras
          </h1>
          <p className="animate-fade-up delay-200 text-zinc-400 text-lg max-w-2xl mx-auto">
            Frota completa de equipamentos pesados e galeria de obras realizadas. Capacidade técnica para projetos de qualquer porte.
          </p>
        </div>
      </section>

      {/* MAQUINÁRIO */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="animate-fade-up section-tag justify-center">
              <span className="h-px w-6 bg-yellow-400 inline-block" />
              Nossa Frota
              <span className="h-px w-6 bg-yellow-400 inline-block" />
            </p>
            <h2 className="animate-fade-up delay-100 section-title">Equipamentos Disponíveis</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map((machine, i) => (
              <div
                key={machine.name}
                className={`animate-fade-up delay-${((i % 3) + 1) * 100} machinery-card group relative overflow-hidden rounded-sm bg-zinc-900 border border-zinc-800 hover:border-yellow-400/50 transition-all duration-300`}
              >
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src={machine.image}
                    alt={machine.name}
                    className="machinery-img w-full h-full object-cover transition-transform duration-500"
                  />
                  <div className="machinery-overlay absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                    <span className="text-white font-bold text-lg text-center px-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {machine.name}
                    </span>
                    <button
                      onClick={() => navigateTo('contact')}
                      className="flex items-center gap-2 bg-yellow-400 text-black text-xs font-bold px-4 py-2 rounded-sm uppercase tracking-wider hover:bg-yellow-300 transition-colors"
                    >
                      <Eye size={14} />
                      Solicitar
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-bold text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {machine.name}
                    </h3>
                    <span className="text-yellow-400 text-xs font-semibold bg-yellow-400/10 px-2 py-0.5 rounded-sm border border-yellow-400/20">
                      {machine.tag}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-xs leading-relaxed">{machine.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA DE OBRAS */}
      <section className="py-24" style={{ background: '#0D0D0D' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="animate-fade-up section-tag justify-center">
              <span className="h-px w-6 bg-yellow-400 inline-block" />
              Portfólio
              <span className="h-px w-6 bg-yellow-400 inline-block" />
            </p>
            <h2 className="animate-fade-up delay-100 section-title">Galeria de Obras</h2>
            <p className="animate-fade-up delay-200 text-zinc-500 text-sm mt-3">
              Exibindo {visibleGalleryImages.length} de {galleryImages.length} imagens por vez. Clique para ampliar ou abra a galeria completa.
            </p>
          </div>

          <div className={`gallery-spotlight-grid animate-fade-up delay-100 ${isGalleryVisible ? 'is-visible' : 'is-hidden'}`}>
            {visibleGalleryImages.map((img) => (
              <div
                key={`${img.src}-${img.index}`}
                className="gallery-spotlight-card relative group cursor-pointer overflow-hidden rounded-sm"
                onClick={() => openLightbox(img.index)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <Eye size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>

          <div className="animate-fade-up delay-200 mt-10 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setShowAllWorks((prev) => !prev)}
              className="btn-outline"
              aria-expanded={showAllWorks}
              aria-controls="todas-as-obras"
            >
              {showAllWorks ? <X size={16} /> : <Grid2x2 size={16} />}
              Ver todas as obras
            </button>
            <p className="text-zinc-600 text-xs text-center max-w-xl">
              A grade acima mostra so uma parte da galeria para manter a pagina leve; o botao abre a visualizacao completa logo abaixo.
            </p>
          </div>

          <div
            id="todas-as-obras"
            className={`all-works-panel ${showAllWorks ? 'is-open' : ''}`}
            aria-hidden={!showAllWorks}
          >
            <div className="all-works-panel-inner">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-white font-black text-2xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Todas as obras
                  </h3>
                  <p className="text-zinc-500 text-sm mt-1">
                    Visualizacao completa com {galleryImages.length} imagens.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllWorks(false)}
                  className="text-zinc-400 hover:text-yellow-400 transition-colors bg-zinc-900 border border-zinc-800 rounded-sm p-3"
                  aria-label="Fechar galeria completa"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="all-works-grid">
                {galleryImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className="all-works-card relative group overflow-hidden rounded-sm text-left"
                    onClick={() => openLightbox(i)}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-all duration-300 flex items-center justify-center">
                      <Eye size={22} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIPOS DE SERVIÇOS */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="animate-fade-up section-tag justify-center">
              <span className="h-px w-6 bg-yellow-400 inline-block" />
              O que oferecemos
              <span className="h-px w-6 bg-yellow-400 inline-block" />
            </p>
            <h2 className="animate-fade-up delay-100 section-title">Tipos de Serviços</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicosList.map((servico, i) => (
              <div
                key={servico.title}
                className={`animate-fade-up delay-${(i + 1) * 100} card-dark p-6`}
              >
                <div className="w-12 h-12 bg-yellow-400/10 border border-yellow-400/20 rounded-sm flex items-center justify-center text-yellow-400 mb-5">
                  {servico.icon}
                </div>
                <h3 className="text-white font-bold text-sm mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {servico.title}
                </h3>
                <ul className="space-y-2">
                  {servico.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-zinc-500 text-xs leading-relaxed">
                      <span className="text-yellow-400 mt-0.5 shrink-0">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-black font-black text-2xl md:text-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Pronto para começar seu projeto?
            </h3>
            <p className="text-yellow-900 text-sm mt-1">
              Entre em contato e solicite um orçamento personalizado.
            </p>
          </div>
          <button
            onClick={() => navigateTo('contact')}
            className="shrink-0 bg-black text-white font-bold px-8 py-3 rounded-sm uppercase tracking-wider text-sm hover:bg-zinc-800 transition-colors duration-200 flex items-center gap-2"
          >
            Solicitar orçamento
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {lightboxOpen && (
        <Lightbox
          images={galleryImages.map((img) => img.src)}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
          onNext={() => setLightboxIndex((prev) => (prev + 1) % galleryImages.length)}
        />
      )}
    </div>
  );
}
