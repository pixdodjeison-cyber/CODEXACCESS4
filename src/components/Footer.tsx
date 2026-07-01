import React from 'react';
import { 
  Instagram, 
  Linkedin, 
  Facebook, 
  ArrowUp, 
  ShieldAlert, 
  Heart,
  Globe,
  Sparkles
} from 'lucide-react';
import { CodeAccessLogo } from './CodeAccessLogo';

interface FooterProps {
  contrastMode: string;
}

export function Footer({ contrastMode }: FooterProps) {
  
  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Set focus back on skip content button or first element
    const skipBtn = document.getElementById('btn-skip-content');
    if (skipBtn) {
      skipBtn.focus();
    }
  };

  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(target);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      (targetElement as HTMLElement).focus();
    }
  };

  return (
    <footer 
      className={`py-12 md:py-16 transition-all duration-300 font-sans ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-t border-yellow-400' 
          : 'bg-slate-950 text-slate-300 border-t border-slate-900'
      }`}
      role="contentinfo"
      aria-label="Rodapé Institucional"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer layout splits structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-900">
          
          {/* Col 1: Bio */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            
            <CodeAccessLogo colors={contrastMode === 'high-contrast' ? 'high-contrast' : 'original'} />

            <p className={`text-xs sm:text-sm max-w-sm ${contrastMode === 'high-contrast' ? 'text-slate-100' : 'text-slate-400'}`}>
              Especialistas em conectar tecnologia moderna, marketing digital de alta conversão e acessibilidade web inteligente para que todas as empresas alcancem o máximo de resultados inclusivos.
            </p>

            {/* Social media connections triggers */}
            <div className="flex items-center space-x-3 pt-2" aria-label="Nossas Redes Sociais">
              
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full border transition ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 hover:bg-slate-900 text-yellow-400' 
                    : 'border-slate-800 hover:border-blue-500 hover:text-white text-slate-400'
                }`}
                title="Siga a CodeAccess no LinkedIn"
                aria-label="Perfil do LinkedIn"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full border transition ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 hover:bg-slate-900 text-yellow-400' 
                    : 'border-slate-800 hover:border-[#00df5d] hover:text-white text-slate-400'
                }`}
                title="Siga a CodeAccess no Instagram"
                aria-label="Perfil do Instagram"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full border transition ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 hover:bg-slate-900 text-yellow-400' 
                    : 'border-slate-800 hover:border-[#00df5d] hover:text-white text-slate-400'
                }`}
                title="Visite nossa página no Facebook"
                aria-label="Página do Facebook"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>

            </div>

          </div>

          {/* Col 2: Quick navigation links */}
          <div className="md:col-span-3 flex flex-col space-y-3">
            <strong className="text-slate-100 text-sm font-semibold uppercase tracking-wider">
              Navegação Rápida
            </strong>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a 
                  href="#inicio" 
                  onClick={(e) => handleLinkClick(e, '#inicio')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Início / Topo
                </a>
              </li>
              <li>
                <a 
                  href="#servicos" 
                  onClick={(e) => handleLinkClick(e, '#servicos')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a 
                  href="#acessibilidade" 
                  onClick={(e) => handleLinkClick(e, '#acessibilidade')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Acessibilidade Web
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => handleLinkClick(e, '#portfolio')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Projetos / Portfólio
                </a>
              </li>
              <li>
                <a 
                  href="#marketing" 
                  onClick={(e) => handleLinkClick(e, '#marketing')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Google & Meta Ads
                </a>
              </li>
              <li>
                <a 
                  href="#contato" 
                  onClick={(e) => handleLinkClick(e, '#contato')}
                  className={`transition-colors duration-200 hover:text-[#00df5d] ${
                    contrastMode === 'high-contrast' ? 'text-yellow-400 hover:underline' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Falar Conosco
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal compliance badges and certification details */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            
            <strong className="text-slate-100 text-sm font-semibold uppercase tracking-wider">
              Legislação & Conformidade
            </strong>

            {/* Badges block */}
            <div className="space-y-2 text-[11px] text-slate-400">
              
              <div className="p-2.5 rounded bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                <Globe className="h-4 w-4 text-[#00df5d] flex-shrink-0" />
                <span>Selos WCAG 2.2 AA (Universal Web Standards)</span>
              </div>

              <div className="p-2.5 rounded bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-[#00df5d] flex-shrink-0" />
                <span>Lei Brasileira de Inclusão nº 13.146</span>
              </div>

              <div className="p-2.5 rounded bg-slate-900/60 border border-slate-800 flex items-center space-x-2">
                <ShieldAlert className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span>eMAG (Modelo de Acessibilidade de Governo)</span>
              </div>

            </div>

          </div>

        </div>

        {/* Corporate copyright details and scroll to top buttons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="text-slate-400 text-center sm:text-left leading-normal">
            <div>
              &copy; {currentYear} <strong>CodeAccess Soluções Digitais Ltda</strong>. CNPJ 00.000.000/0001-00. Todos os direitos reservados.
            </div>
            <div className="mt-1 text-[10px] text-slate-400">
              Desenvolvido orgulhosamente com foco em acessibilidade digital (<Heart className="h-3 w-3 inline text-red-500 fill-red-500" /> para todos).
            </div>
          </div>

          <button
            onClick={handleScrollToTop}
            title="Voltar ao início da página"
            aria-label="Voltar para o topo"
            className={`p-3 rounded-xl border transition group outline-none ${
              contrastMode === 'high-contrast'
                ? 'border-yellow-400 text-yellow-400 hover:bg-slate-900'
                : 'bg-slate-900 hover:bg-slate-830 border-slate-800 text-slate-350 hover:text-white'
            }`}
            id="footer-btn-scroll-top"
          >
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
          </button>

        </div>

      </div>
    </footer>
  );
}
