import { useState } from 'react';
import { 
  Users, 
  Search, 
  Settings, 
  ShieldAlert, 
  BookOpen, 
  CheckCircle,
  FileText,
  Accessibility,
  EyeOff,
  Sparkles
} from 'lucide-react';

interface AccessibilitySectionProps {
  contrastMode: string;
}

export function AccessibilitySection({ contrastMode }: AccessibilitySectionProps) {
  // Simulator state: normal, cataract, deuteranopia, protanopia
  const [visionFilter, setVisionFilter] = useState<'normal' | 'cataract' | 'deuteranopia'>('normal');

  const accessibilityAudits = [
    { title: 'Auditoria WCAG 2.2', desc: 'Avaliação minuciosa de todo o código, contrastes e navegação de teclado por checklist rigoroso.' },
    { title: 'Correção de Sites Existentes', desc: 'Refatoração de código legado para inclusão de tags ARIA, estrutura semântica correta e foco lógico.' },
    { title: 'Consultoria Estratégica', desc: 'Direcionamento para equipes de design e desenvolvimento para inserção de acessibilidade desde o Figma.' },
    { title: 'Gestão & Treinamentos', desc: 'Capacite sua equipe interna de marketing e TI para publicar artigos, criativos e sistemas 100% inclusivos.' },
    { title: 'Testes com Usuários Reais', desc: 'Feedback e validação real com pessoas cegas, com baixa visão e limitações motoras severas.' },
    { title: 'Laudos & Declarações', desc: 'Emissão de Laudos de Acessibilidade técnica com validade jurídica comprovando a conformidade legal.' }
  ];

  const getSimulatedImageStyle = () => {
    switch (visionFilter) {
      case 'cataract':
        return 'blur-[3px] brightness-90';
      case 'deuteranopia':
        // Simulating red-green color blindness
        return 'contrast-[95%] hue-rotate-[60deg] saturate-[60%]';
      default:
        return 'filter-none';
    }
  };

  return (
    <section 
      id="acessibilidade" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-gradient-to-b from-slate-950 to-slate-900 border-slate-900'
      }`}
      aria-labelledby="accessibility-special-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid layout splits content and interactive simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Context */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div className="flex justify-start">
              <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded text-xs font-semibold uppercase ${
                contrastMode === 'high-contrast' 
                  ? 'border border-yellow-400 text-yellow-400 bg-white/5' 
                  : 'bg-[#00df5d]/10 border-[#00df5d]/20 text-[#00df5d]'
              }`}>
                <Accessibility className="h-4 w-4" />
                <span>Lei nº 13.146 - LBI Compliant</span>
              </span>
            </div>

            <h2 id="accessibility-special-title" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white leading-tight">
              Sua Empresa Preparada para Todos os Usuários
            </h2>

            <p className={`text-base leading-relaxed ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-300'}`}>
              A acessibilidade digital não é apenas uma obrigação jurídica no Brasil (Lei Brasileira de Inclusão), mas uma incrível oportunidade de ampliar seu mercado para mais de 
              <strong> 45 milhões de brasileiros</strong> com alguma deficiência, além de consolidar a identidade ética de sua marca.
            </p>

            {/* Audit Checklist Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {accessibilityAudits.map((item, idx) => (
                <div 
                   key={idx} 
                  className={`p-4 rounded-xl border ${
                    contrastMode === 'high-contrast'
                      ? 'border-yellow-400 bg-white/5 text-yellow-400'
                      : 'bg-slate-900/60 border-slate-800/80'
                  }`}
                >
                  <h3 className="text-sm font-bold text-white mb-1 flex items-center space-x-2">
                    <span className="h-2 w-2 rounded-full bg-[#00df5d]" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* VLIBRAS Integration mandatory section */}
            <div className={`mt-6 p-6 rounded-2xl border ${
              contrastMode === 'high-contrast'
                ? 'border-yellow-400 bg-white/5 text-yellow-400'
                : 'bg-[#00df5d]/5 border-[#00df5d]/15'
            }`}>
              <div className="flex items-center space-x-3 mb-3">
                <div className="h-9 w-9 flex items-center justify-center rounded bg-[#00df5d] text-slate-950 font-bold text-sm">
                  VL
                </div>
                <h3 className="text-base font-bold text-white">
                  Inclusão para Pessoas Surdas
                </h3>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-300'
              }`}>
                <strong>Este site conta com integração ao VLibras</strong>, o software assistivo do Governo Federal que faz a conversão direta de textos escritos para a Língua Brasileira de Sinais (LIBRAS). Isso permite a navegação autônoma de usuários surdos de forma totalmente livre. Clique no botão de mão flutuante à sua direita para testar ou ativar!
              </p>
            </div>

          </div>

          {/* Right Block: Interactive Sensory Simulation Visualizer */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className={`w-full max-w-sm rounded-2xl border p-6 shadow-2xl relative ${
              contrastMode === 'high-contrast'
                ? 'bg-black text-yellow-400 border-yellow-400'
                : 'bg-slate-900 border-slate-800/80 text-white'
            }`}>
              
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
                <span className="text-xs uppercase font-mono tracking-wider text-slate-400">Simulador de Visão Sensorial</span>
                <EyeOff className="h-4 w-4 text-[#00df5d]" />
              </div>

              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Interaja abaixo para testar visualmente os desafios enfrentados por pessoas com comprometimento sensorial ao navegar na web unoptimized.
              </p>

              {/* Selector filters buttons */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  { id: 'normal', label: 'Sem Barreiras' },
                  { id: 'cataract', label: 'Catarata' },
                  { id: 'deuteranopia', label: 'Daltonismo' }
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setVisionFilter(btn.id as any)}
                    className={`py-1.5 px-1 text-[10px] sm:text-xs font-bold rounded transition outline-none ${
                      visionFilter === btn.id
                        ? contrastMode === 'high-contrast'
                          ? 'bg-yellow-400 text-black'
                          : 'bg-[#00df5d] text-slate-950 font-extrabold'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* Page Mockup inside the simulated state with CSS filter */}
              <div className={`rounded-xl overflow-hidden border border-slate-800 transition-all duration-300 ${getSimulatedImageStyle()}`}>
                
                {/* Header of mock template */}
                <div className="bg-slate-950 py-2.5 px-3 flex items-center justify-between border-b border-slate-800">
                  <div className="flex space-x-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="h-2 w-2 rounded-full bg-yellow-500" />
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">meusite.com.br</span>
                </div>

                {/* Content body of mock template inside filter */}
                <div className="bg-slate-900 p-4 space-y-3">
                  
                  {/* Bad visual elements illustration */}
                  <div className="space-y-1">
                    <div className="h-3 w-16 bg-blue-500 rounded" />
                    <div className="h-2 w-full bg-slate-700 rounded" />
                    <div className="h-2 w-5/6 bg-slate-700 rounded" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-1">
                    <div className="bg-slate-800 p-2 rounded text-center">
                      <div className="h-1 w-full bg-[#00df5d] rounded mb-1" />
                      <div className="h-2 w-3/4 bg-slate-700 mx-auto rounded" />
                    </div>
                    <div className="bg-slate-800 p-2 rounded text-center">
                      <div className="h-1 w-full bg-blue-400 rounded mb-1" />
                      <div className="h-2 w-1/2 bg-slate-700 mx-auto rounded" />
                    </div>
                    <div className="bg-slate-800 p-2 rounded text-center">
                      <div className="h-1 w-full bg-orange-400 rounded mb-1" />
                      <div className="h-2 w-2/3 bg-slate-700 mx-auto rounded" />
                    </div>
                  </div>

                  {/* High light focus overlay */}
                  <div className="p-2 border border-dashed border-slate-700 rounded text-[10px] text-slate-400 leading-normal flex items-start space-x-1.5">
                    <span className="text-[#00df5d] font-bold font-mono">✔</span>
                    <span>Código limpo com descritores alt-text e contraste equilibrado pela CodeAccess.</span>
                  </div>

                </div>

              </div>

              {/* Educational annotation explaining what happens */}
              <div className="mt-4 p-3 rounded bg-slate-950/50 text-[11px] text-slate-400 leading-relaxed border border-slate-800">
                {visionFilter === 'normal' && (
                  <span><strong>Modo normal</strong>: Layouts responsivos e navegação harmônica padrão.</span>
                )}
                {visionFilter === 'cataract' && (
                  <span className="text-[#00df5d]">
                    <strong>Desafio Catarata</strong>: Detalhes finos e contrastes ruins desaparecem completamente. Botões sem descritores marcantes geram perda imediata de conversão de clientes.
                  </span>
                )}
                {visionFilter === 'deuteranopia' && (
                  <span className="text-[#00df5d]">
                    <strong>Desafio Daltonismo</strong>: Tons de vermelho/verde tornam-se indistinguíveis. Indicadores de preenchimento de formulário baseados apenas em cores tornam o formulário inutilizável.
                  </span>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
