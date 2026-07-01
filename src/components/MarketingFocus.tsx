import { useState } from 'react';
import { 
  TrendingUp, 
  Search, 
  CheckCircle, 
  Smartphone, 
  HelpCircle, 
  Sparkles, 
  PlusSquare,
  Flame,
  PhoneCall,
  Coins,
  LineChart,
  UserCheck
} from 'lucide-react';

interface MarketingFocusProps {
  contrastMode: string;
}

export function MarketingFocus({ contrastMode }: MarketingFocusProps) {
  // Budget slider state for interactive ROI calculations
  const [budget, setBudget] = useState<number>(3000);

  const calculateLeads = (investment: number) => {
    // Estimating average cost per commercial click (CPC = 2.50) and average conversion rate of landing page = 8%
    const clicks = Math.round(investment / 2.5);
    return Math.round(clicks * 0.08);
  };

  const calculateROI = (investment: number) => {
    // Estimating average value of client deal * conversion rate of opportunities.
    const averageLTV = 4000;
    const leadsCount = calculateLeads(investment);
    // Assuming 10% of leads close deals with CodeAccess optimized assets
    const sales = Math.round(leadsCount * 0.1);
    return sales * averageLTV;
  };

  const estimatedLeads = calculateLeads(budget);
  const estimatedRevenue = calculateROI(budget);
  const netROI = estimatedRevenue - budget;

  const benefitsGoogle = [
    { title: 'Mais Visibilidade', desc: 'Sua marca vista por clientes com alta intenção de compra no exato momento da busca.' },
    { title: 'Mais Ligações & Contatos', desc: 'Direcionamento direto de interesse para chats de vendas no seu WhatsApp.' },
    { title: 'Mais Orçamentos', desc: 'Atração de leads qualificados diariamente, prontos para ouvir sua cotação.' },
    { title: 'Mais Vendas Rápidas', desc: 'Diferente de estratégias lentas, os anúncios trazem conversões desde o dia um.' },
    { title: 'Resultados Mensuráveis', desc: 'Acompanhe cada centavo investido com relatórios periódicos de conversão.' }
  ];

  const socialFeatures = [
    { label: 'Gestão Completa de Canais', desc: 'Otimização, publicação e moderação estratégica em todas as redes.' },
    { label: 'Criação de Conteúdo Autoral', desc: 'Análise aprofundada de branding para produzir posts, carrosséis e vídeos magnéticos.' },
    { label: 'Impulsionamento & Segmentação', desc: 'Configuração cirúrgica nos painéis do Meta Ads para atingir seu ICP com precisão.' },
    { label: 'Estratégias Personalizadas', desc: 'Cada empresa é única. Criamos funis de conteúdo específicos para seu funil de vendas.' },
    { label: 'Relatórios Mensais Claros', desc: 'Reuniões de acompanhamento de cliques, engajamento e novas conversões.' }
  ];

  return (
    <section 
      id="marketing" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-900 border-slate-850 text-slate-100'
            : 'bg-slate-900/30 border-slate-900'
      }`}
      aria-labelledby="marketing-main-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            Geração de Clientes Ativa
          </span>
          <h2 id="marketing-main-heading" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white mt-4">
            Apareça para Quem Quer Comprar e Engaje Seu Público
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Dominamos as principais redes de anúncios patrocinados para gerar orçamentos imediatos de vendas enquanto construímos uma marca amigável e acessível.
          </p>
        </div>

        {/* Marketing Splits layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Card 1: Google Ads Premium Segment */}
          <div className={`p-6 sm:p-10 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${
            contrastMode === 'high-contrast'
              ? 'bg-black border-yellow-400'
              : 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800 hover:border-blue-500/25'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <span className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                    <Search className="h-6 w-6 text-blue-400" />
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white">Google Ads</h3>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-550">Rede de Pesquisa & Google Shopping</span>
                  </div>
                </div>
                <Flame className="h-5 w-5 text-amber-500 animate-pulse" />
              </div>

              <h4 className="text-lg font-bold font-display text-white mb-4">
                Apareça no Topo do Google e Venda Mais
              </h4>

              <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                contrastMode === 'high-contrast' ? 'text-slate-200' : 'text-slate-400'
              }`}>
                Posicione sua empresa no exato momento de urgência e busca comercial de seus clientes. Capturamos o tráfego mais valioso e direcionamos diretamente para suas páginas de aterrisagem de alta performance.
              </p>

              {/* Benefits layout list */}
              <ul className="space-y-4 mb-8" aria-label="Benefícios do Google Ads pela CodeAccess">
                {benefitsGoogle.map((benefit, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#00df5d] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white text-sm block">{benefit.title}</strong>
                      <span className="text-xs text-slate-400 leading-normal">{benefit.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulated Live interactive Graph / Calculator */}
            <div className={`p-5 rounded-2xl border ${
              contrastMode === 'high-contrast' 
                ? 'border-yellow-400 bg-white/5' 
                : 'bg-slate-950 border-slate-850'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase font-mono tracking-wider font-bold text-slate-300">
                  Simulador de Crescimento & ROI
                </span>
                <Coins className="h-4 w-4 text-yellow-400" />
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs font-semibold mb-1 text-slate-300">
                  <span id="investment-slider-label">Investimento Mensal Previsto:</span>
                  <span className="text-[#00df5d] font-bold">R$ {budget.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="15000" 
                  step="500"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00df5d]"
                  aria-labelledby="investment-slider-label"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
                  <span>R$ 1.000</span>
                  <span>R$ 7.500</span>
                  <span>R$ 15.000+</span>
                </div>
              </div>

              {/* Graphical result meters representing growth */}
              <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-800/80">
                <div className="p-2 bg-slate-900/60 rounded">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Visitas Úteis</span>
                  <span className="text-xs font-mono text-blue-400 font-bold">~{Math.round(budget / 2.5)}</span>
                </div>
                <div className="p-2 bg-slate-900/60 rounded">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Leads Esperados</span>
                  <span className="text-xs font-mono text-[#00df5d] font-bold">~{estimatedLeads}</span>
                </div>
                <div className="p-2 bg-slate-900/60 rounded">
                  <span className="text-[10px] text-slate-400 block mb-0.5">Novo Faturamento</span>
                  <span className="text-xs font-mono text-yellow-400 font-bold">R$ {(estimatedRevenue).toLocaleString()}</span>
                </div>
              </div>

              {/* Progress growth bar simulation */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span>Projeção de Escala de Contas</span>
                  <span className="text-[#00df5d] font-medium">92% eficiência de CPC</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#00df5d] h-full transition-all duration-300" 
                    style={{ width: `${Math.min((budget / 15000) * 100, 100)}%` }}
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Card 2: Redes Sociais & Meta Ads Segment */}
          <div className={`p-6 sm:p-10 rounded-3xl border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${
            contrastMode === 'high-contrast'
              ? 'bg-black border-yellow-400'
              : 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800 hover:border-[#00df5d]/25'
          }`}>
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <span className="p-3 bg-[#00df5d]/10 text-[#00df5d] rounded-xl border border-[#00df5d]/20">
                    <Smartphone className="h-6 w-6 text-[#00df5d]" />
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white">Redes Sociais & Meta Ads</h3>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-550">Instagram, Facebook, LinkedIn</span>
                  </div>
                </div>
                <Sparkles className="h-5 w-5 text-[#00df5d]" />
              </div>

              <h4 className="text-lg font-bold font-display text-white mb-4">
                Transforme Seguidores em Clientes
              </h4>

              <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                contrastMode === 'high-contrast' ? 'text-slate-200' : 'text-slate-400'
              }`}>
                Engaje e conquiste uma comunidade real em torno dos valores éticos de inclusão e performance da sua empresa. Formatamos criativos de alto nível visual que detêm o scroll do usuário e geram cadastros.
              </p>

              {/* Social features item list */}
              <ul className="space-y-4 mb-8" aria-label="Recursos de Gestão de Redes Sociais pela CodeAccess">
                {socialFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#00df5d] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="text-white text-sm block">{feat.label}</strong>
                      <span className="text-xs text-slate-400 leading-normal">{feat.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulated Mobile Instagram post mockup representing aesthetic social assets */}
            <div className={`p-4 rounded-xl border ${
              contrastMode === 'high-contrast' 
                ? 'border-yellow-400 bg-white/5' 
                : 'bg-slate-950 border-slate-850'
            }`}>
              {/* Profile Bar */}
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="h-6 w-6 rounded-full bg-[#00df5d] flex items-center justify-center font-bold text-[10px] text-slate-950">
                    CA
                  </div>
                  <div>
                    <span className="font-bold text-white block leading-none">codeaccess.tech</span>
                    <span className="text-[9px] text-slate-400">Patrocinado · São Paulo</span>
                  </div>
                </div>
                <span className="text-slate-500 font-bold">···</span>
              </div>

              {/* Post Creative graphic block simulated */}
              <div className="aspect-video bg-gradient-to-r from-blue-950 to-[#00df5d]/25 rounded-lg p-4 flex flex-col justify-between mb-2">
                <span className="text-[8px] bg-white/15 backdrop-blur-sm text-white px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest font-mono select-none self-start">
                  Acessibilidade Web
                </span>
                
                <div>
                  <h5 className="text-white font-extrabold font-display text-sm tracking-tight leading-tight">
                    Seu site já é preparado para os 45M de brasileiros PNE?
                  </h5>
                  <p className="text-[#00df5d] font-semibold text-[10px] mt-1">Conquiste conformidade jurídica e expanda seu faturamento.</p>
                </div>

                <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-white/10 text-[9px] text-white">
                  <span>codeaccess.com.br</span>
                  <span className="text-[#00df5d] font-bold border border-[#00df5d]/40 px-2 py-0.5 rounded bg-[#00df5d]/10">Saiba Mais</span>
                </div>
              </div>

              {/* Engagement likes labels */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                <div className="flex items-center space-x-1">
                  <span className="h-2 w-2 rounded-full bg-[#00df5d]" />
                  <span className="font-bold text-white">codeaccess</span>
                  <span>e outras 412 pessoas curtiram</span>
                </div>
                <span className="font-semibold text-[#00df5d]">98% cliques positivos</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
