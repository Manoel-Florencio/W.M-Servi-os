import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

type Page = 'home' | 'machinery' | 'contact';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Maquinário & Obras', page: 'machinery' },
    { label: 'Contato', page: 'contact' },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled || mobileOpen
            ? 'bg-zinc-950/98 backdrop-blur-sm shadow-lg shadow-black/40 border-b border-zinc-800'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-18 py-3">
            <button onClick={() => handleNav('home')} className="focus:outline-none">
              <img
                src="/images/logo.png"
                alt="W.M Serviços"
                className="h-10 md:h-32 w-auto object-contain"
              />
            </button>

            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNav(link.page)}
                  className={`nav-link text-sm font-medium transition-colors duration-200 ${
                    currentPage === link.page
                      ? 'text-yellow-400 active'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:+5592984526732"
                className="flex items-center gap-2 bg-yellow-400 text-black text-sm font-bold px-4 py-2 rounded-sm hover:bg-yellow-300 transition-colors duration-200 uppercase tracking-wide"
              >
                <Phone size={14} />
                (92) 98452-6732
              </a>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white p-2 hover:text-yellow-400 transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-zinc-950 border-t border-zinc-800 px-4 py-4 space-y-1">
            {links.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNav(link.page)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-sm transition-colors duration-200 ${
                  currentPage === link.page
                    ? 'text-yellow-400 bg-yellow-400/10'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+5592984526732"
              className="flex items-center gap-2 mt-3 bg-yellow-400 text-black text-sm font-bold px-4 py-3 rounded-sm hover:bg-yellow-300 transition-colors duration-200 uppercase tracking-wide justify-center"
            >
              <Phone size={14} />
              (92) 98452-6732
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
