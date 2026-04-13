import { useEffect, useRef } from 'react';
import {
  ArrowRight, ChevronDown, Wrench, Zap, Users, MapPin,
  HardHat, Truck, Mountain, Building2, CheckCircle2,
  MessageCircle
} from 'lucide-react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

type Page = 'home' | 'machinery' | 'contact';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

function CounterCard({ value, label, suffix = '+' }: { value: number; label: string; suffix?: string }) {
  const { count, ref } = useAnimatedCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black text-yellow-400" style={{ fontFamily: 'Montserrat, sans-serif' }}>
        {suffix}{count}
      </div>
      <div className="text-zinc-400 text-sm mt-2 uppercase tracking-widest">{label}</div>
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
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

  const navigateTo = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const diferenciais = [
    {
      icon: <HardHat size={28} />,
      title: 'Equipamentos Modernos',
      desc: 'Frota atualizada com maquinário pesado de última geração para garantir produtividade máxima.',
    },
    {
      icon: <Zap size={28} />,
      title: 'Agilidade nas Obras',
      desc: 'Cumprimos prazos com rigor, garantindo a entrega dos projetos dentro do cronograma estabelecido.',
    },
    {
      icon: <Users size={28} />,
      title: 'Profissionais Qualificados',
      desc: 'Equipe com operadores experientes e certificados, prontos para qualquer tipo de obra.',
    },
    {
      icon: <MapPin size={28} />,
      title: 'Atendimento Regional',
      desc: 'Cobertura em Manaus e toda a região do Amazonas com logística eficiente.',
    },
  ];

  const servicos = [
    { icon: <Mountain size={22} />, title: 'Terraplanagem', desc: 'Preparação e nivelamento de terrenos para construção civil e infraestrutura.' },
    { icon: <Truck size={22} />, title: 'Transporte de Materiais', desc: 'Transporte especializado de materiais de construção e aterro para obras.' },
    { icon: <Building2 size={22} />, title: 'Obras Civis', desc: 'Execução de serviços de engenharia civil com qualidade e segurança.' },
    { icon: <Wrench size={22} />, title: 'Locação de Máquinas', desc: 'Locação de equipamentos pesados com operador para sua obra.' },
  ];

  return (
    <div ref={sectionsRef}>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/2101137/pexels-photo-2101137.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          }}
        />
        <div className="absolute inset-0 gradient-overlay" />
        <div className="absolute inset-0" style={{ background: 'rgba(13,13,13,0.55)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20">
          <div className="max-w-3xl">
            <div className="animate-fade-up flex items-center gap-3 mb-6">
              <div className="h-0.5 w-10 bg-yellow-400" />
              <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
                W.M Filho LTDA – Manaus/AM
              </span>
            </div>

            <h1
              className="animate-fade-up delay-100 text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] text-shadow mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Soluções em<br />
              <span className="text-yellow-400">Engenharia</span><br />
              com Eficiência
            </h1>

            <p className="animate-fade-up delay-200 text-zinc-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Terraplanagem, transporte de materiais, obras civis e locação de máquinas pesadas.
              Qualidade e confiança em cada projeto.
            </p>

            <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo('machinery')}
                className="btn-primary"
              >
                Conheça nossos serviços
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className="btn-outline"
              >
                Solicitar orçamento
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <ChevronDown size={28} className="text-yellow-400 opacity-80" />
        </div>
      </section>

      {/* SOBRE A EMPRESA */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="animate-fade-left section-tag">
                <span className="h-px w-6 bg-yellow-400 inline-block" />
                Sobre a Empresa
              </p>
              <h2 className="animate-fade-left delay-100 section-title yellow-line mb-8">
                Experiência que<br />transforma projetos
              </h2>
              <p className="animate-fade-left delay-200 text-zinc-400 text-base leading-relaxed mb-5">
                A <strong className="text-white">W.M Serviços</strong> é uma empresa especializada em serviços de engenharia sediada em Manaus, Amazonas. Atuamos com dedicação e profissionalismo em projetos de terraplanagem, movimentação de terra, transporte de materiais e execução de obras civis.
              </p>
              <p className="animate-fade-left delay-300 text-zinc-400 text-base leading-relaxed mb-5">
                Com uma frota moderna de maquinário pesado e uma equipe de operadores qualificados, garantimos qualidade, segurança e agilidade em cada projeto. Nossa missão é entregar resultados sólidos, cumprindo prazos e superando as expectativas de nossos clientes.
              </p>
              <p className="animate-fade-left delay-400 text-zinc-400 text-base leading-relaxed mb-8">
                A empresa surgiu no final de <strong className="text-white">2022</strong> com foco em locação de máquinas e equipamentos para obras em geral. Com o crescimento contínuo, expandimos nossa atuação para os{' '}
                <strong className="text-white">serviços de engenharia</strong>, atuando hoje em diversas frentes dentro do setor.
              </p>

              <ul className="animate-fade-left delay-500 space-y-3 mb-10">
                {[
                  'Frota própria de equipamentos pesados',
                  'Equipe técnica certificada',
                  'Atendimento em Manaus e interior do AM',
                  'CNPJ: 48.755.515/0001-28',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-zinc-300 text-sm">
                    <CheckCircle2 size={16} className="text-yellow-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigateTo('contact')}
                className="animate-fade-left delay-600 btn-primary"
              >
                Fale conosco
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="animate-fade-right relative">
              <div className="relative rounded-sm overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Obra W.M Serviços"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,13,13,0.5) 0%, transparent 60%)' }} />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-yellow-400 text-black p-5 rounded-sm shadow-2xl">
                <div className="text-3xl font-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>+50</div>
                <div className="text-xs font-bold uppercase tracking-wider mt-1">Obras realizadas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="py-24" style={{ background: '#0D0D0D' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="animate-fade-up section-tag justify-center">
              <span className="h-px w-6 bg-yellow-400 inline-block" />
              Por que nos escolher
              <span className="h-px w-6 bg-yellow-400 inline-block" />
            </p>
            <h2 className="animate-fade-up delay-100 section-title">
              Nossos Diferenciais
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diferenciais.map((item, i) => (
              <div
                key={item.title}
                className={`animate-fade-up delay-${(i + 1) * 100} card-dark p-6 group`}
              >
                <div className="w-14 h-14 bg-yellow-400/10 border border-yellow-400/20 rounded-sm flex items-center justify-center text-yellow-400 mb-5 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-base mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="animate-fade-left section-tag">
                <span className="h-px w-6 bg-yellow-400 inline-block" />
                O que fazemos
              </p>
              <h2 className="animate-fade-left delay-100 section-title yellow-line mb-10">
                Serviços que<br />entregamos
              </h2>
              <div className="space-y-4">
                {servicos.map((item, i) => (
                  <div key={item.title} className={`animate-fade-left delay-${(i + 2) * 100} flex gap-4 p-5 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-yellow-400/40 transition-colors duration-200`}>
                    <div className="text-yellow-400 shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <h4 className="text-white font-bold text-sm mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {item.title}
                      </h4>
                      <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-right grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/2760243/pexels-photo-2760243.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Terraplanagem"
                className="rounded-sm aspect-square object-cover w-full"
              />
              <img
                src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Transporte"
                className="rounded-sm aspect-square object-cover w-full mt-8"
              />
              <img
                src="https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Obras"
                className="rounded-sm aspect-square object-cover w-full -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Maquinário"
                className="rounded-sm aspect-square object-cover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTADORES */}
      <section className="py-20 counter-section border-t border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-zinc-800">
            <CounterCard value={50} label="Obras Realizadas" />
            <CounterCard value={30} label="Clientes Atendidos" />
            <CounterCard value={15} label="Máquinas Disponíveis" />
            <CounterCard value={5} label="Anos de Experiência" />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className="relative py-28 overflow-hidden"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3862365/pexels-photo-3862365.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(13,13,13,0.88)' }} />
        <div className="absolute inset-0 border-y-2 border-yellow-400/20" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="animate-fade-up section-tag justify-center">
            <span className="h-px w-6 bg-yellow-400 inline-block" />
            Vamos trabalhar juntos
            <span className="h-px w-6 bg-yellow-400 inline-block" />
          </p>
          <h2
            className="animate-fade-up delay-100 text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Precisa de serviços de<br />
            <span className="text-yellow-400">engenharia?</span>
          </h2>
          <p className="animate-fade-up delay-200 text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Fale conosco agora e solicite um orçamento sem compromisso. Atendemos Manaus e toda a região do Amazonas.
          </p>
          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5592984526732?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={18} />
              Fale pelo WhatsApp
            </a>
            <button
              onClick={() => navigateTo('contact')}
              className="btn-outline"
            >
              Enviar mensagem
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
