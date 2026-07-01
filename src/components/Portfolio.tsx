import { useState } from 'react';
import { 
  ExternalLink,
  Laptop,
  CheckCircle,
  Smartphone,
  ShieldCheck,
  TrendingUp,
  Brain,
  Scale,
  ShoppingBag,
  ForkKnife,
  Truck,
  Building
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  contrastMode: string;
}

export function Portfolio({ contrastMode }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'sites' | 'apps' | 'sistemas'>('all');

  const portfolioItems: PortfolioItem[] = [
    {
      id: 'clinica',
      title: 'Portal Integrado e Agendamento - Clínica BemViver',
      clientType: 'Clínica Médica de Grande Porte',
      category: 'Site',
      imageUrl: 'bg-gradient-to-br from-[#0052cc] to-[#00df5d] text-white',
      description: 'Desenvolvimento de portal institucional de alta velocidade integrado a prontuário digital e agendamento acessível para consultas médicas e exames.',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      metrics: 'Aumento de 160% no agendamento online de consultas e testes',
      wcagApplied: 'Conformidade WCAG 2.2 Nível AA, navegação fluida por sintetizadores de voz e focos assistidos.'
    },
    {
      id: 'advocacia',
      title: 'Identidade Digital e Acordo Ágil - Advocacia Rezende',
      clientType: 'Escritório de Advocacia Tributária e Geral',
      category: 'Site',
      imageUrl: 'bg-gradient-to-br from-slate-800 to-amber-700 text-slate-100',
      description: 'Landing pages de alta performance otimizadas para captação automática de clientes corporativos e integrações para chat imediato.',
      technologies: ['React', 'Next.js', 'Tailwind', 'Meta Ads', 'Google Ads'],
      metrics: 'Custos por lead qualificado reduzido em 42% no primeiro mês',
      wcagApplied: 'Navegação sequencial por teclado total e alta relação de contraste de cores (mínimo de 4.5:1).'
    },
    {
      id: 'loja',
      title: 'E-commerce Responsivo de Alta Conversão - Boutique Aura',
      clientType: 'Loja Virtual de Moda e Decoração',
      category: 'E-commerce',
      imageUrl: 'bg-gradient-to-br from-pink-700 to-purple-800 text-pink-100',
      description: 'Desenvolvimento de e-commerce personalizado com checkouts simplificados em uma única etapa e experiência integrada.',
      technologies: ['Vite', 'Tailwind', 'Recharts', 'Stripe API', 'Google Analytics 4'],
      metrics: 'Alta de 45% nas taxas globais de conversão de carrinho',
      wcagApplied: 'Rótulos HTML estruturados para tags de formulários e leitores de telas, fluxos de compras autônomos.'
    },
    {
      id: 'restaurante',
      title: 'Cardápio Digital e Reservas de Mesas - Bistrô Sabor',
      clientType: 'Restaurante e Cafeteria Premium',
      category: 'Site',
      imageUrl: 'bg-gradient-to-br from-rose-800 to-amber-600 text-rose-100',
      description: 'Site institucional moderno apresentando experiência gourmet refinada, com cardápio digital interativo e reserva direta.',
      technologies: ['React', 'Tailwind', 'Framer Motion', 'SEO Local'],
      metrics: 'Mais de 8.500 reservas efetuadas organicamente por SEO Técnico',
      wcagApplied: 'Cardápio em formato PDF estruturado legível e fotos de pratos com textos alternativos semânticos descritivos.'
    },
    {
      id: 'delivery',
      title: 'Aplicativo de Entregas Expresso - RotaRápida',
      clientType: 'Aplicativo de Delivery e Logística Expressa',
      category: 'App',
      imageUrl: 'bg-gradient-to-br from-[#00df5d] to-[#0052cc] text-white',
      description: 'Aplicativo completo para iOS e Android destinado ao rastreamento e solicitação de cargas e compras locais.',
      technologies: ['React Native', 'TypeScript', 'Tailwind CSS', 'Firebase API'],
      metrics: 'Mais de 50.000 entregas efetuadas e avaliação de 4.8 estrelas nas lojas',
      wcagApplied: 'Modos de acessibilidade do sistema móvel herdados (iOS VoiceOver e Android TalkBack integrados).'
    },
    {
      id: 'corporativo',
      title: 'Intranet e Gestão de RH - Grupo Sul S.A.',
      clientType: 'Holding e Sistema Empresarial Multidisciplinar',
      category: 'Sistema',
      imageUrl: 'bg-gradient-to-br from-[#0a192f] via-blue-950 to-[#00df5d]/85 text-white',
      description: 'Plataforma administrativa corporativa para gestão de fluxo de tarefas e comunicação de funcionários.',
      technologies: ['React', 'TypeScript', 'Tailwind', 'Express', 'D3.js Dataviz'],
      metrics: 'Redução de 34% no tempo médio gasto em fluxos de chamados internos de TI',
      wcagApplied: 'Conformidade total eMAG com alto-contraste nativo para colaboradores com deficiência visual.'
    }
  ];

  const handleTabClick = (tab: 'all' | 'sites' | 'apps' | 'sistemas') => {
    setActiveTab(tab);
  };

  const getFilteredItems = () => {
    if (activeTab === 'all') return portfolioItems;
    if (activeTab === 'sites') return portfolioItems.filter(item => item.category === 'Site' || item.category === 'E-commerce');
    if (activeTab === 'apps') return portfolioItems.filter(item => item.category === 'App');
    if (activeTab === 'sistemas') return portfolioItems.filter(item => item.category === 'Sistema');
    return portfolioItems;
  };

  const renderProductIcon = (id: string) => {
    const props = { className: 'h-10 w-10 text-[#00df5d] opacity-90' };
    switch (id) {
      case 'clinica': return <Brain {...props} />;
      case 'advocacia': return <Scale {...props} />;
      case 'loja': return <ShoppingBag {...props} />;
      case 'restaurante': return <ForkKnife {...props} />;
      case 'delivery': return <Truck {...props} />;
      case 'corporativo': return <Building {...props} />;
      default: return <Laptop {...props} />;
    }
  };

  return (
    <section 
      id="portfolio" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-slate-950 border-slate-900'
      }`}
      aria-labelledby="portfolio-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            Casos de Sucesso Comprovados
          </span>
          <h2 id="portfolio-title" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white mt-4">
            Projetos que Geram Impacto e Inclusão
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Explore como ajudamos empresas de diversos setores a escalarem suas captações de clientes com solutions digitais robustas, modernas e acessíveis.
          </p>
        </div>

        {/* Tab Selection Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Filtrar Portfólio">
          {[
            { id: 'all', label: 'Todos os Projetos' },
            { id: 'sites', label: 'Sites & E-commerce' },
            { id: 'apps', label: 'Aplicativos Móveis' },
            { id: 'sistemas', label: 'Sistemas Web' }
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => handleTabClick(tab.id as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition duration-200 outline-none ${
                activeTab === tab.id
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

        {/* Portfolio Cards Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          role="region"
          aria-live="polite"
        >
          {getFilteredItems().map((item) => (
            <div
              key={item.id}
              className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                contrastMode === 'high-contrast'
                  ? 'bg-black text-yellow-400 border-yellow-400'
                  : contrastMode === 'dark-contrast'
                    ? 'bg-slate-950 border-slate-800'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-[#00df5d]/35 hover:shadow-[0_0_30px_rgba(0,223,93,0.1)]'
              }`}
            >
              {/* Fake visual image representation constructed through Tailwind CSS and Icons for clean vector aesthetics */}
              <div className={`p-8 relative min-h-[160px] flex flex-col justify-between overflow-hidden ${
                contrastMode === 'high-contrast' 
                  ? 'bg-slate-900 border-b border-yellow-400' 
                  : item.imageUrl
              }`}>
                {/* Visual Backdrop overlays */}
                <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply pointer-events-none" />
                <div className="absolute inset-0 bg-radial-gradient(100%_100%_at_bottom_right,transparent_70%,rgba(0,0,0,0.4)) pointer-events-none" />

                <div className="flex items-center justify-between relative z-10">
                  <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                    contrastMode === 'high-contrast' ? 'bg-yellow-400 text-black' : 'bg-slate-950/60 text-slate-200'
                  }`}>
                    {item.category}
                  </span>
                  <div className="flex space-x-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-white opacity-40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white opacity-60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white opacity-100" />
                  </div>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <span className="text-white font-extrabold font-display text-lg tracking-tight line-clamp-1">
                      {item.title.split(' - ')[0]}
                    </span>
                    <span className="text-slate-300 text-[11px] block mt-0.5">
                      {item.clientType}
                    </span>
                  </div>
                  {renderProductIcon(item.id)}
                </div>
              </div>

              {/* Descriptive Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className={`text-xs sm:text-sm mt-1 leading-relaxed mb-4 ${
                    contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-300'
                  }`}>
                    {item.description}
                  </p>

                  {/* List of technologies utilized */}
                  <div className="mb-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block mb-1.5">
                      Tecnologias Utilizadas
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {item.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            contrastMode === 'high-contrast' 
                              ? 'border-yellow-400 text-slate-100' 
                              : 'bg-slate-950 text-slate-300 border-slate-800'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Performance results/metrics metrics block */}
                <div className={`p-4 rounded-xl border mt-4 ${
                  contrastMode === 'high-contrast' 
                    ? 'border-yellow-400 bg-white/5' 
                    : 'bg-slate-950 border-slate-800/80'
                }`}>
                  <div className="flex items-center space-x-1.5 mb-2">
                    <TrendingUp className="h-4 w-4 text-[#00df5d]" />
                    <span className="text-xs uppercase font-mono tracking-widest font-bold text-slate-300">
                      Resultado Comercial
                    </span>
                  </div>
                  <p className="text-xs text-white font-bold mb-3">
                    {item.metrics}
                  </p>

                  <div className="pt-2.5 border-t border-slate-800/50 flex items-start space-x-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#00df5d] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block">
                        Acessibilidade Aplicada:
                      </span>
                      <span className="text-[10px] text-slate-300 leading-normal">
                        {item.wcagApplied}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
