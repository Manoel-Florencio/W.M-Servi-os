import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import Logo from './Logo';

type Page = 'home' | 'machinery' | 'contact';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo size="lg" />
            <p className="text-zinc-400 text-sm leading-relaxed mt-5 max-w-xs">
              Empresa especializada em serviços de engenharia, terraplanagem, transporte e locação de máquinas pesadas em Manaus e região.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-800 hover:bg-yellow-400 hover:text-black text-zinc-400 rounded-sm flex items-center justify-center transition-all duration-200"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-800 hover:bg-yellow-400 hover:text-black text-zinc-400 rounded-sm flex items-center justify-center transition-all duration-200"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Navegação</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', page: 'home' as Page },
                { label: 'Maquinário & Obras', page: 'machinery' as Page },
                { label: 'Contato', page: 'contact' as Page },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    onClick={() => handleNav(item.page)}
                    className="text-zinc-400 hover:text-yellow-400 text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-yellow-400 shrink-0 mt-0.5" />
                <span className="text-zinc-400 text-sm leading-relaxed">
                  Rua João Bruno, 781 – São Raimundo<br />
                  Manaus – AM, CEP 69.027-0770
                </span>
              </li>
              <li>
                <a href="tel:+5592984526732" className="flex items-center gap-3 text-zinc-400 hover:text-yellow-400 text-sm transition-colors duration-200">
                  <Phone size={16} className="text-yellow-400 shrink-0" />
                  (92) 98452-6732
                </a>
              </li>
              <li>
                <a href="mailto:wmfilho561@gmail.com" className="flex items-center gap-3 text-zinc-400 hover:text-yellow-400 text-sm transition-colors duration-200">
                  <Mail size={16} className="text-yellow-400 shrink-0" />
                  wmfilho561@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-zinc-500 text-xs">
            © {new Date().getFullYear()} W.M Filho LTDA – CNPJ 48.755.515/0001-28. Todos os direitos reservados.
          </p>
          <p className="text-zinc-600 text-xs">
            Soluções em Engenharia com eficiência e confiança.
          </p>
        </div>
      </div>
    </footer>
  );
}
