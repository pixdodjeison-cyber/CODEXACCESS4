import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, PhoneCall, Sparkles, Laptop, ShieldCheck } from 'lucide-react';
import { CodeAccessLogo } from './CodeAccessLogo';

interface NavbarProps {
  contrastMode: string;
}

export function Navbar({ contrastMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section tracking for nav underline high-light
      const sections = ['inicio', 'servicos', 'acessibilidade', 'portfolio', 'processo', 'marketing', 'contato'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const menuItems = [
    { label: 'Início', target: '#inicio', id: 'inicio' },
    { label: 'Serviços', target: '#servicos', id: 'servicos' },
    { label: 'Acessibilidade', target: '#acessibilidade', id: 'acessibilidade' },
    { label: 'Portfólio', target: '#portfolio', id: 'portfolio' },
    { label: 'Metodologia', target: '#processo', id: 'processo' },
    { label: 'Google & Social Ads', target: '#marketing', id: 'marketing' },
    { label: 'Contato', target: '#contato', id: 'contato' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(target);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      // Keep keyboard focus correct
      (targetElement as HTMLElement).focus();
    }
  };

  const getNavbarStyles = () => {
    if (contrastMode === 'high-contrast') {
      return 'bg-black text-yellow-400 border-b border-yellow-400';
    }
    if (contrastMode === 'dark-contrast') {
      return 'bg-slate-900 border-b border-teal-900 text-slate-100';
    }
    // Standard Premium modern translucent tech blurred visual:
    return scrolled 
      ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 py-3' 
      : 'bg-slate-950/80 backdrop-blur-sm border-b border-transparent py-5';
  };

  return (
    <nav 
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${getNavbarStyles()}`}
      role="navigation"
      aria-label="Menu de Navegação Principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Name using the new official brand SVG component */}
          <a 
            href="#inicio" 
            onClick={(e) => handleLinkClick(e, '#inicio')}
            className="flex items-center group outline-none"
            title="CodeAccess - Voltar ao topo"
            aria-label="CodeAccess - Logo. Voltar ao Início"
          >
            <CodeAccessLogo 
              className="h-10 sm:h-12" 
              colors={contrastMode === 'high-contrast' ? 'high-contrast' : 'original'} 
            />
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.target}
                onClick={(e) => handleLinkClick(e, item.target)}
                className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-200 outline-none ${
                  contrastMode === 'high-contrast'
                    ? activeSection === item.id
                      ? 'bg-yellow-400 text-black font-black underline decoration-2'
                      : 'text-yellow-400 hover:bg-slate-800'
                    : activeSection === item.id
                      ? 'text-[#00df5d] bg-[#00df5d]/10 border-b-2 border-[#00df5d] rounded-none'
                      : 'text-slate-300 hover:text-[#00df5d] hover:bg-slate-800/10'
                }`}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden xl:flex items-center space-x-3">
            <a 
              href="#contato"
              onClick={(e) => handleLinkClick(e, '#contato')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition outline-none ${
                contrastMode === 'high-contrast'
                  ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                  : 'border border-slate-700 hover:border-blue-500 bg-slate-900/50 hover:bg-slate-800 text-slate-200 hover:text-white'
              }`}
              id="nav-cta-budget"
            >
              Orçamento Rápido
            </a>
            
            <a 
              href="https://wa.me/5511999999999?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento+com+a+CodeAccess." 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center space-x-1.5 px-4 py-2 text-xs font-bold rounded-md transition duration-200 outline-none ${
                contrastMode === 'high-contrast'
                  ? 'bg-yellow-400 text-black font-black hover:bg-yellow-300'
                  : 'bg-[#00df5d] hover:bg-[#00c550] text-slate-950 hover:shadow-[0_0_15px_rgba(0,223,93,0.35)]'
              }`}
              id="nav-cta-whatsapp"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none ${
                contrastMode === 'high-contrast'
                  ? 'text-yellow-400 hover:bg-slate-900'
                  : 'text-slate-400 hover:text-[#00df5d] hover:bg-slate-800/50'
              }`}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              id="btn-mobile-menu"
            >
              <span className="sr-only">Menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Offscreen Drawer */}
      {mobileMenuOpen && (
        <div 
          className={`lg:hidden shadow-xl border-t ${
            contrastMode === 'high-contrast' 
              ? 'bg-black text-yellow-400 border-yellow-400' 
              : contrastMode === 'dark-contrast'
                ? 'bg-slate-950 border-teal-900 text-slate-100'
                : 'bg-slate-950 border-slate-800 text-slate-200'
          }`}
          id="mobile-navigation-menu"
        >
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.target}
                onClick={(e) => handleLinkClick(e, item.target)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  activeSection === item.id 
                    ? contrastMode === 'high-contrast'
                      ? 'bg-yellow-400 text-black font-black'
                      : 'bg-[#00df5d]/10 text-[#00df5d] border-l-4 border-[#00df5d]'
                    : 'hover:bg-slate-800'
                }`}
              >
                {item.label}
              </a>
            ))}
            
            {/* Quick CTA Action for Mobile */}
            <div className="pt-4 pb-2 border-t border-slate-800 px-3 space-y-2.5">
              <a
                href="#contato"
                onClick={(e) => handleLinkClick(e, '#contato')}
                className={`block w-full text-center py-3 rounded-md text-sm font-bold ${
                  contrastMode === 'high-contrast'
                    ? 'border-2 border-yellow-400 text-yellow-400'
                    : 'bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200'
                }`}
              >
                Solicitar Orçamento
              </a>
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento+com+a+CodeAccess."
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-3 rounded-md text-sm font-bold ${
                  contrastMode === 'high-contrast'
                    ? 'bg-yellow-400 text-black font-black'
                    : 'bg-[#00df5d] hover:bg-[#00c550] text-slate-950'
                }`}
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
