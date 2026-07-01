import { useState } from 'react';
import { 
  Globe, 
  Smartphone, 
  Share2, 
  TrendingUp, 
  Search, 
  Eye, 
  CheckCircle,
  Megaphone,
  ArrowRight
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesProps {
  contrastMode: string;
  onSelectService: (serviceName: string) => void;
}

export function Services({ contrastMode, onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'dev' | 'mkt' | 'acc'>('all');

  const services: ServiceItem[] = [
    {
      id: 'sites',
      category: 'dev',
      title: 'Desenvolvimento de Sites',
      description: 'Criação de ecossistemas web de alta performance que elevam a presença online de sua marca com foco em estabilidade, design de ponta e conversão de leads.',
      icon: 'Globe',
      details: [
        'Sites Institucionais Autorais',
        'Landing Pages de Altíssima Conversão',
        'Portais de Conteúdo & Blogs corporativos',
        'Lojas Virtuais (E-commerce personalizado)',
        'Layouts 100% Responsivos e Fluidos'
      ],
      highlights: ['Carregamento Instantâneo', 'SEO-Ready', 'Padrão WCAG']
    },
    {
      id: 'apps',
      category: 'dev',
      title: 'Desenvolvimento de Aplicativos',
      description: 'Engenharia de aplicativos nativos e híbridos sob medida para dispositivos móveis, focados em usabilidade fluida e arquitetura escalável.',
      icon: 'Smartphone',
      details: [
        'Aplicativos Android Nativos',
        'Aplicativos iOS (iPhone e iPad)',
        'Sistemas Móveis Corporativos Integrados',
        'Plataformas e Apps de Delivery rápidos',
        'UI/UX otimizado para telas sensíveis ao toque'
      ],
      highlights: ['Push Notifications', 'Offline First', 'Integração de APIs']
    },
    {
      id: 'redes-sociais',
      category: 'mkt',
      title: 'Gestão de Redes Sociais',
      description: 'Posicionamento estratégico e criação de conteúdo profissional que conectam sua marca com a audiência e geram engajamento recorrente.',
      icon: 'Share2',
      details: [
        'Planejamento Estratégico de Conteúdo',
        'Criação de Arte & Redação profissional (Feed e Reels)',
        'Gestão de LinkedIn, Instagram e Facebook',
        'Impulsionamentos e Criação de Audiências',
        'Análise de Métricas e Relatórios mensais'
      ],
      highlights: ['Design Autoral', 'Foco no ICP', 'Análise Semanal']
    },
    {
      id: 'google-ads',
      category: 'mkt',
      title: 'Google Ads',
      description: 'Coloque sua empresa no topo das buscas do Google no momento exato em que seus futuros clientes estão procurando por seus produtos ou serviços.',
      icon: 'Megaphone',
      details: [
        'Campanhas na Rede de Pesquisa',
        'Anúncios na Rede de Display (Parceiros do Google)',
        'Campanhas Avançadas de Remarketing inteligente',
        'Performance Max (PMax) orientada a vendas',
        'Configuração de Tag de Conversão e Analytics GA4'
      ],
      highlights: ['Leads Qualificados', 'ROI Controlado', 'Acompanhamento Diário']
    },
    {
      id: 'meta-ads',
      category: 'mkt',
      title: 'Meta Ads',
      description: 'Atraia compradores qualificados e potencialize sua escala de conversão no Facebook, Instagram e mensageiros por meio de criativos persuasivos e segmentação avançada.',
      icon: 'TrendingUp',
      details: [
        'Campanhas de Geração de Cadastro e Leads',
        'Anúncios de Mensagem direta para o WhatsApp',
        'Anúncios de Conversão para E-commerces',
        'Remarketing no Instagram e Facebook Stories',
        'Testes A/B constantes de Públicos e Copys'
      ],
      highlights: ['Públicos Semelhantes', 'Criativos de Alta CTR', 'Otimização de Custos']
    },
    {
      id: 'seo',
      category: 'mkt',
      title: 'SEO (Otimização para Google)',
      description: 'Alcance visitas orgânicas qualificadas de forma constante sem pagar por clique, estruturando sua arquitetura web e conteúdos no padrão que os algoritmos recomendam.',
      icon: 'Search',
      details: [
        'SEO Técnico (Performance e Core Web Vitals)',
        'SEO Local (Google Meu Negócio & Busca de proximidade)',
        'Pesquisa de Palavras-Chave de alta intenção comercial',
        'Link Building e Autoridade de Domínio',
        'Produção de Conteúdo Estruturado'
      ],
      highlights: ['Sem custo por clique', 'Resultados de Longo Prazo', 'SEO On-Page']
    },
    {
      id: 'acessibilidade',
      category: 'acc',
      title: 'Acessibilidade Web',
      description: 'Especialidade CodeAccess. Adequamos seus portais e aplicativos para que pessoas com deficiências visuais, motoras, auditivas ou cognitivas naveguem com total autonomia.',
      icon: 'Eye',
      details: [
        'Auditoria completa de Acessibilidade digital',
        'Adequação e Correção para níveis WCAG 2.2 AA',
        'Conformidade integral com eMAG (Governo Federal)',
        'Testes de Acessibilidade com leitores de tela reais',
        'Consultoria estratégica e emissão de Laudo de Acessibilidade'
      ],
      highlights: ['Sem Barreiras de Uso', 'Evite Riscos Legais', 'Impacto Social Real']
    }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const renderIcon = (iconName: string) => {
    const props = { className: 'h-6 w-6 text-[#00df5d]' };
    switch (iconName) {
      case 'Globe': return <Globe {...props} />;
      case 'Smartphone': return <Smartphone {...props} />;
      case 'Share2': return <Share2 {...props} />;
      case 'Megaphone': return <Megaphone {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Search': return <Search {...props} />;
      case 'Eye': return <Eye {...props} />;
      default: return <Globe {...props} />;
    }
  };

  const handleServiceSelect = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const targetElement = document.getElementById('contato');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      targetElement.focus();
    }
  };

  return (
    <section 
      id="servicos" 
      className={`py-20 md:py-28 font-sans transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-slate-950 border-slate-900'
      }`}
      aria-labelledby="servicos-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            O Que Fazemos de Melhor
          </span>
          <h2 id="servicos-title" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight mt-4">
            Soluções Digitais Premium de Ponta a Ponta
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Da infraestrutura de código de alta qualidade às estratégias mais precisas de aquisição de clientes. Tudo isso com inclusão digital embarcada nativamente.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Filtrar Serviços">
          {[
            { id: 'all', label: 'Todos os Serviços' },
            { id: 'dev', label: 'Tecnologia / Desenvolvimento' },
            { id: 'mkt', label: 'Marketing de Alta Performance' },
            { id: 'acc', label: 'Acessibilidade Digital' }
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeCategory === tab.id}
              aria-controls="services-grid"
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition duration-200 outline-none ${
                activeCategory === tab.id
                  ? contrastMode === 'high-contrast'
                    ? 'bg-yellow-400 text-black font-black'
                    : 'bg-[#00df5d] text-slate-950 font-bold shadow-md shadow-[#00df5d]/20'
                  : contrastMode === 'high-contrast'
                    ? 'border border-yellow-400 text-yellow-400 hover:bg-white/5'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid layout */}
        <div 
          id="services-grid" 
          role="region" 
          aria-live="polite"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`p-6 sm:p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-[#00df5d] ${
                contrastMode === 'high-contrast'
                  ? 'bg-black text-yellow-400 border-yellow-400'
                  : contrastMode === 'dark-contrast'
                    ? 'bg-slate-950 border-zinc-800 hover:border-teal-500'
                    : service.category === 'dev'
                      ? 'bg-slate-900/40 hover:bg-slate-900/90 border-slate-800/80 hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(0,82,204,0.15)]'
                      : 'bg-slate-900/40 hover:bg-slate-900/90 border-slate-800/80 hover:border-[#00df5d]/40 hover:shadow-[0_0_25px_rgba(0,223,93,0.15)]'
              }`}
            >
              <div>
                
                {/* Icon header */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-3 rounded-xl border ${
                    contrastMode === 'high-contrast' ? 'border-yellow-400 text-yellow-400' : 'bg-slate-950 border-slate-800'
                  }`}>
                    {renderIcon(service.icon)}
                  </div>
                  {service.category === 'acc' && (
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      contrastMode === 'high-contrast' ? 'bg-yellow-400 text-black' : 'bg-[#00df5d]/15 text-[#00df5d] border border-[#00df5d]/25'
                    }`}>
                      Diferencial CodeAccess
                    </span>
                  )}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold font-display tracking-tight text-white mb-3">
                  {service.title}
                </h3>

                {/* Short Paragraph */}
                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                  contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'
                }`}>
                  {service.description}
                </p>

                {/* Sub Bullet Details list */}
                <ul className="space-y-2 mb-6" aria-label={`Sub-serviços de ${service.title}`}>
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-xs text-slate-300">
                      <CheckCircle className="h-3.5 w-3.5 text-[#00df5d] mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span className={contrastMode === 'high-contrast' ? 'text-slate-200' : 'text-slate-300'}>
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Buttons inside Card */}
              <div className="border-t border-slate-800/80 pt-5 mt-4">
                
                {/* Metric list pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.highlights.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${
                        contrastMode === 'high-contrast' 
                          ? 'border-yellow-400 text-yellow-400' 
                          : 'bg-slate-950/80 text-[#00df5d] border-slate-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => handleServiceSelect(service.title)}
                  className={`w-full inline-flex items-center justify-center space-x-1.5 py-2 px-4 rounded text-xs font-bold transition outline-none ${
                    contrastMode === 'high-contrast'
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300'
                      : 'bg-slate-950 border border-slate-800 hover:border-[#00df5d] hover:text-white hover:bg-slate-900 text-slate-300'
                  }`}
                  aria-label={`Solicitar orçamento para o serviço de ${service.title}`}
                  id={`btn-service-cta-${service.id}`}
                >
                  <span>Solicitar Orçamento</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
