import React from 'react';
import { ArrowRight, Phone, Send, CheckCircle2, Award, Users, TrendingUp, Laptop } from 'lucide-react';

interface HeroProps {
  contrastMode: string;
}

export function Hero({ contrastMode }: HeroProps) {
  
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      contactSection.focus();
    }
  };

  const getContainerBg = () => {
    if (contrastMode === 'high-contrast') {
      return 'bg-black text-yellow-400';
    }
    if (contrastMode === 'dark-contrast') {
      return 'bg-slate-950 text-slate-100';
    }
    return 'bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,82,204,0.25),rgba(255,255,255,0))]';
  };

  return (
    <header 
      id="inicio"
      className={`relative min-h-[85vh] flex items-center justify-center py-16 md:py-24 overflow-hidden border-b ${
        contrastMode === 'high-contrast' ? 'border-yellow-400' : 'border-slate-900'
      } ${getContainerBg()}`}
    >
      {/* Decorative Cyber Grid Background Pattern (Disabled in High Contrast for layout clarity conforming with WCAG) */}
      {contrastMode === 'normal' && (
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#00df5d] to-[#0052cc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052cc_0.3px,transparent_0.3px),linear-gradient(to_bottom,#0052cc_0.3px,transparent_0.3px)] bg-[size:4rem_4rem] opacity-30" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 flex flex-col space-y-6 lg:text-left text-center">
            
            {/* Elite Badge */}
            <div className="flex justify-center lg:justify-start">
              <span className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border ${
                contrastMode === 'high-contrast'
                  ? 'border-yellow-400 text-yellow-400 bg-white/10'
                  : 'bg-[#00df5d]/10 border-[#00df5d]/20 text-[#00df5d]'
              }`}>
                <CheckCircle2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                <span>Especialistas em Inclusão Digital & Performance</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-balance leading-tight">
              Transformamos{' '}
              <span className={contrastMode === 'high-contrast' ? 'text-yellow-400 underline decoration-yellow-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-[#00df5d] to-[#00aaff]'}>
                Tecnologia, Marketing
              </span>{' '}
              e{' '}
              <span className={contrastMode === 'high-contrast' ? 'text-white' : 'text-[#00df5d]'}>
                Acessibilidade
              </span>{' '}
              em Resultados
            </h1>

            {/* Subtitle */}
            <p className={`text-base sm:text-lg md:text-xl font-normal max-w-2xl lg:mx-0 mx-auto ${
              contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-300'
            }`}>
              Desenvolvemos sites, aplicativos e estratégias digitais de tráfego pago que aumentam a conversão da sua empresa e garantem acessibilidade total em conformidade com as leis e diretrizes vigentes.
            </p>

            {/* Call to Actions Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={handleScrollToContact}
                className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-lg font-bold text-base shadow-lg transition-all duration-300 outline-none ${
                  contrastMode === 'high-contrast'
                    ? 'bg-yellow-400 text-black hover:bg-yellow-300 font-extrabold focus:ring-4 focus:ring-white'
                    : 'bg-[#00df5d] hover:bg-[#00ce55] text-slate-950 hover:shadow-[0_0_20px_rgba(0,223,93,0.4)] focus:ring-4 focus:ring-[#00df5d]/50'
                }`}
                title="Ir para o formulário de orçamento no final do site"
                aria-label="Solicitar Orçamento de Projeto"
                id="hero-btn-quote"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento+com+a+CodeAccess."
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-lg font-bold text-base border transition-all duration-300 outline-none ${
                  contrastMode === 'high-contrast'
                    ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400/15 focus:ring-4 focus:ring-white'
                    : 'border-slate-800 hover:border-blue-500/50 bg-slate-900/40 hover:bg-slate-900 text-slate-100 hover:text-white focus:ring-4 focus:ring-slate-800'
                }`}
                aria-label="Falar conosco via WhatsApp institucional"
                id="hero-btn-whatsapp"
              >
                <Phone className="h-5 w-5 text-[#00df5d]" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Extra assurance badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-4 text-xs font-medium text-slate-400">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#00df5d]" />
                <span>WCAG 2.2 AA Compliance</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#00df5d]" />
                <span>Adequação Lei de Inclusão nº 13.146</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#00df5d]" />
                <span>ROI Focado em Vendas</span>
              </span>
            </div>

          </div>

          {/* Interactive Hero Graphic Area (Statistics Board) */}
          <div className="lg:col-span-5 flex justify-center w-full relative">
            <div className={`relative p-6 sm:p-8 rounded-2xl w-full max-w-md border shadow-2xl transition-all duration-300 ${
              contrastMode === 'high-contrast'
                ? 'bg-black text-yellow-400 border-yellow-400'
                : 'bg-gradient-to-b from-slate-900 to-slate-950 border-slate-800/80 hover:border-blue-500/30'
            }`}>
              
              {/* Card Title */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
                <div className="flex items-center space-x-2">
                  <span className="h-3 w-3 rounded-full bg-[#00df5d] animate-pulse" />
                  <span className="text-xs uppercase font-mono tracking-widest text-slate-400">CodeAccess Live Stats</span>
                </div>
                <Award className="h-4 w-4 text-[#00df5d]" />
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Stat 1 */}
                <div className={`p-4 rounded-xl border transition-all duration-200 ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 bg-white/5' 
                    : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">Aplicações entregues</span>
                    <Laptop className="h-3.5 w-3.5 text-blue-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-[#00df5d]">
                    +200
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Projetos</span>
                </div>

                {/* Stat 2 */}
                <div className={`p-4 rounded-xl border transition-all duration-200 ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 bg-white/5' 
                    : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">Parcerias de Sucesso</span>
                    <Users className="h-3.5 w-3.5 text-blue-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                    +100
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Clientes</span>
                </div>

                {/* Stat 3 */}
                <div className={`p-4 rounded-xl border transition-all duration-200 ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 bg-white/5' 
                    : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">Gestão de Tráfego</span>
                    <TrendingUp className="h-3.5 w-3.5 text-blue-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-[#00df5d]">
                    +500
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Campanhas ativos</span>
                </div>

                {/* Stat 4 */}
                <div className={`p-4 rounded-xl border transition-all duration-200 ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 bg-white/5' 
                    : 'bg-slate-950/80 border-slate-800 hover:bg-slate-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">Índice Net Promoter</span>
                    <Award className="h-3.5 w-3.5 text-yellow-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-yellow-400">
                    98%
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Satisfação</span>
                </div>

              </div>

              {/* Dynamic conversion mini interactive simulator */}
              <div className={`mt-5 p-4 rounded-xl border ${
                contrastMode === 'high-contrast'
                  ? 'border-yellow-400 bg-white/5'
                  : 'bg-slate-950/50 border-slate-800/80 text-xs'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-300">Auditoria WCAG Grátis</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#00df5d]/15 text-[#00df5d] border border-[#00df5d]/20">Novo</span>
                </div>
                <p className="text-slate-400 text-[11px] mb-3 leading-relaxed">
                  Avalie o nível de acessibilidade do seu site atual agora mesmo. Nós preparamos um dossiê com erros críticos e oportunidades.
                </p>
                <button 
                  onClick={handleScrollToContact}
                  className="w-full text-center py-2 bg-slate-800 hover:bg-slate-700 text-white rounded font-bold text-xs transition border border-slate-700 hover:border-blue-500"
                >
                  Agendar Diagnóstico Gratuito
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
