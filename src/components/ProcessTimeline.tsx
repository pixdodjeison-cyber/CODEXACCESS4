import { 
  ClipboardCheck, 
  Map, 
  Cpu, 
  ShieldAlert, 
  UploadCloud, 
  LineChart 
} from 'lucide-react';

interface ProcessTimelineProps {
  contrastMode: string;
}

export function ProcessTimeline({ contrastMode }: ProcessTimelineProps) {
  const steps = [
    {
      num: '01',
      title: 'Diagnóstico',
      desc: 'Análise aprofundada de suas necessidades, histórico de conversões e auditoria preliminar de acessibilidade em seus canais.',
      icon: 'ClipboardCheck'
    },
    {
      num: '02',
      title: 'Planejamento',
      desc: 'Mapeamento de arquitetura da informação, definição das estratégias de mídias e delineamento da jornada inclusiva do usuário.',
      icon: 'Map'
    },
    {
      num: '03',
      title: 'Desenvolvimento',
      desc: 'Transformação de conceitos em código modular de extrema velocidade, usando Next.js, TypeScript e Tailwind CSS nativos.',
      icon: 'Cpu'
    },
    {
      num: '04',
      title: 'Testes de Inclusão',
      desc: 'Simulações estruturadas, revisões manuais por teclado, de leitores de telas e validadores WCAG 2.2 AA para eliminar barreiras.',
      icon: 'ShieldAlert'
    },
    {
      num: '05',
      title: 'Lançamento',
      desc: 'Publicação assistida sob servidores seguros, indexação ágil em mecanismos de busca (SEO) e início operacional imediato.',
      icon: 'UploadCloud'
    },
    {
      num: '06',
      title: 'Crescimento',
      desc: 'Otimização contínua de anúncios do Google/Meta, testes A/B, relatórios de conversões e refinamentos de experiência do usuário.',
      icon: 'LineChart'
    }
  ];

  const renderIcon = (iconName: string) => {
    const props = { className: 'h-6 w-6 text-[#00df5d]' };
    switch (iconName) {
      case 'ClipboardCheck': return <ClipboardCheck {...props} />;
      case 'Map': return <Map {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'ShieldAlert': return <ShieldAlert {...props} />;
      case 'UploadCloud': return <UploadCloud {...props} />;
      case 'LineChart': return <LineChart {...props} />;
      default: return <ClipboardCheck {...props} />;
    }
  };

  return (
    <section 
      id="processo" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-slate-950 border-slate-900'
      }`}
      aria-labelledby="process-timeline-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            Como Trabalhamos
          </span>
          <h2 id="process-timeline-title" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white mt-4">
            Metodologia Transparente Orientada a ROI
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Da primeira conversa à conversão constante de leads. Nosso processo garante entregas rápidas, sem ruídos e tecnicamente perfeitas.
          </p>
        </div>

        {/* Timeline Grid (Step items flow logically) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {/* Connector Line decoration (Hidden for mobile layouts to increase space) */}
          {contrastMode === 'normal' && (
            <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-0.5 bg-slate-800 -z-10" />
          )}

          {steps.map((step) => (
            <div
              key={step.num}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-200 flex flex-col justify-between relative ${
                contrastMode === 'high-contrast'
                  ? 'bg-black text-yellow-400 border-yellow-400'
                  : 'bg-slate-900/40 border-slate-800/80 hover:bg-slate-900'
              }`}
            >
              <div>
                
                {/* Step header indicator */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`h-10 w-10 flex items-center justify-center rounded-xl border font-bold text-sm ${
                    contrastMode === 'high-contrast' ? 'border-yellow-400 text-yellow-400' : 'bg-slate-950 border-slate-800 text-[#00df5d]'
                  }`}>
                    {step.num}
                  </div>
                  <div className={`p-2.5 rounded-lg border ${
                    contrastMode === 'high-contrast' ? 'border-yellow-400' : 'bg-slate-950 border-slate-850'
                  }`}>
                    {renderIcon(step.icon)}
                  </div>
                </div>

                {/* Step text info */}
                <h3 className="text-lg font-bold font-display text-white mb-2">
                  {step.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed ${
                  contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'
                }`}>
                  {step.desc}
                </p>

              </div>
              
              {/* Quality Seal */}
              <div className="border-t border-slate-800/50 mt-5 pt-3.5 flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-500">
                <span>Processo CodeAccess</span>
                <span className="text-[#00df5d]">Verificado ✔</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
