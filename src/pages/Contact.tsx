import { useEffect, useRef, useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const sectionsRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setLoading(true);
    setError('');

    const { error: dbError } = await supabase.from('contacts').insert({
      name: form.name,
      phone: form.phone,
      email: form.email,
      message: form.message,
    });

    setLoading(false);

    if (dbError) {
      setError('Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.');
    } else {
      setSuccess(true);
      setForm({ name: '', phone: '', email: '', message: '' });
    }
  };

  const contactInfo = [
    {
      icon: <MapPin size={22} />,
      label: 'Endereço',
      value: 'Rua João Bruno, 781 – São Raimundo\nManaus – AM, CEP 69.027-0770',
      href: 'https://maps.google.com/?q=Rua+João+Bruno+781+São+Raimundo+Manaus+AM',
    },
    {
      icon: <Phone size={22} />,
      label: 'Telefone',
      value: '(92) 98452-6732',
      href: 'tel:+5592984526732',
    },
    {
      icon: <Mail size={22} />,
      label: 'E-mail',
      value: 'wmfilho561@gmail.com',
      href: 'mailto:wmfilho561@gmail.com',
    },
  ];

  return (
    <div ref={sectionsRef}>
      {/* PAGE HERO */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.pexels.com/photos/3862365/pexels-photo-3862365.jpeg?auto=compress&cs=tinysrgb&w=1920')` }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(13,13,13,0.88)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="animate-fade-up section-tag justify-center">
            <span className="h-px w-6 bg-yellow-400 inline-block" />
            Fale conosco
            <span className="h-px w-6 bg-yellow-400 inline-block" />
          </p>
          <h1
            className="animate-fade-up delay-100 text-5xl md:text-6xl font-black text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Entre em <span className="text-yellow-400">Contato</span>
          </h1>
          <p className="animate-fade-up delay-200 text-zinc-400 text-lg max-w-xl mx-auto">
            Solicite um orçamento ou tire suas dúvidas. Nossa equipe está pronta para atender você.
          </p>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* CONTACT INFO */}
            <div className="lg:col-span-2 space-y-6">
              <div className="animate-fade-left">
                <p className="section-tag">
                  <span className="h-px w-6 bg-yellow-400 inline-block" />
                  Informações
                </p>
                <h2 className="section-title yellow-line mb-8">
                  Como nos<br />encontrar
                </h2>
              </div>

              {contactInfo.map((info, i) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.label === 'Endereço' ? '_blank' : undefined}
                  rel={info.label === 'Endereço' ? 'noopener noreferrer' : undefined}
                  className={`animate-fade-left delay-${(i + 1) * 100} flex gap-4 p-5 bg-zinc-900 border border-zinc-800 rounded-sm hover:border-yellow-400/50 transition-all duration-200 group`}
                >
                  <div className="w-12 h-12 bg-yellow-400/10 border border-yellow-400/20 rounded-sm flex items-center justify-center text-yellow-400 shrink-0 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-200">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{info.label}</p>
                    <p className="text-white text-sm font-medium leading-relaxed whitespace-pre-line">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}

              {/* WHATSAPP CTA */}
              <div className="animate-fade-left delay-400 p-5 border-2 border-yellow-400/30 rounded-sm bg-yellow-400/5">
                <p className="text-yellow-400 font-bold text-sm mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Prefere o WhatsApp?
                </p>
                <p className="text-zinc-400 text-xs mb-4 leading-relaxed">
                  Atendimento rápido pelo WhatsApp. Resposta em até 1 hora durante o horário comercial.
                </p>
                <a
                  href="https://wa.me/5592984526732?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-5 py-3 rounded-sm transition-colors duration-200 uppercase tracking-wide w-full justify-center"
                >
                  <MessageCircle size={16} />
                  Falar pelo WhatsApp
                </a>
              </div>

              {/* MAP EMBED PLACEHOLDER */}
              <div className="animate-fade-left delay-500 rounded-sm overflow-hidden border border-zinc-800 aspect-[4/3]">
                <iframe
                  title="Localização W.M Serviços"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.1!2d-60.033!3d-3.133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDcnNTkuMyJTIDYwwrAwMScxOC43Ilc!5e0!3m2!1spt!2sbr!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="lg:col-span-3">
              <div className="animate-fade-right bg-zinc-900 border border-zinc-800 rounded-sm p-8 md:p-10">
                <p className="section-tag">
                  <span className="h-px w-6 bg-yellow-400 inline-block" />
                  Formulário
                </p>
                <h2 className="section-title yellow-line mb-8">Solicitar Orçamento</h2>

                {success ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                    <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center">
                      <CheckCircle2 size={32} className="text-green-400" />
                    </div>
                    <h3 className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Mensagem enviada!
                    </h3>
                    <p className="text-zinc-400 text-sm max-w-sm leading-relaxed">
                      Recebemos sua mensagem e entraremos em contato em breve. Você também pode nos chamar pelo WhatsApp para um retorno mais rápido.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="btn-primary mt-2"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">
                          Nome completo *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Seu nome"
                          required
                          className="w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-600 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">
                          Telefone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="(92) 9 0000-0000"
                          className="w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-600 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        required
                        className="w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-600 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors duration-200"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">
                        Mensagem *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Descreva o serviço desejado, localização da obra, prazo e outras informações relevantes..."
                        required
                        rows={6}
                        className="w-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-600 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors duration-200 resize-none"
                      />
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-sm px-4 py-3">
                        <AlertCircle size={16} className="shrink-0" />
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Solicitar Orçamento
                        </>
                      )}
                    </button>

                    <p className="text-zinc-600 text-xs text-center">
                      * Campos obrigatórios. Respondemos em até 24 horas.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HORÁRIO DE ATENDIMENTO */}
      <section className="py-16" style={{ background: '#0D0D0D' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Segunda – Sexta', value: '07:00 – 18:00' },
              { label: 'Sábado', value: '07:00 – 13:00' },
              { label: 'Domingo', value: 'Fechado' },
            ].map((item, i) => (
              <div key={item.label} className={`animate-fade-up delay-${(i + 1) * 100} py-6 px-4 border border-zinc-800 rounded-sm`}>
                <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2">{item.label}</p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
