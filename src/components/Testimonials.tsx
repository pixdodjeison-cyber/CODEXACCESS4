import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TestimonialItem } from '../types';

interface TestimonialsProps {
  contrastMode: string;
}

export function Testimonials({ contrastMode }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      id: 'dep-1',
      name: 'Adriano de Souza',
      role: 'Diretor de Operações',
      company: 'Grupo Sul S.A.',
      text: 'A CodeAccess transformou nossa presença digital de Recursos Humanos corporativos e aumentou significativamente nossos resultados operacionais internos de produtividade. O atendimento é humanizado.',
      rating: 5,
      avatarUrl: 'AS'
    },
    {
      id: 'dep-2',
      name: 'Clara Rezende',
      role: 'Sócia Fundadora',
      company: 'Advocacia Rezende',
      text: 'Além do excelente site institucional desenvolvido de forma rápida, agora temos uma plataforma totalmente acessível. Nossos clientes elogiam a facilidade e o Google Ads nos trouxe retornos já no primeiro mês.',
      rating: 5,
      avatarUrl: 'CR'
    },
    {
      id: 'dep-3',
      name: 'Jorge Albuquerque',
      role: 'Gestor de E-commerce',
      company: 'Boutique Aura',
      text: 'O tráfego pago configurado pela agência CodeAccess trouxe dezenas de novos clientes logo na primeira semana de campanhas de tráfego. O painel de acessibilidade deles é fenomenal de usar!',
      rating: 5,
      avatarUrl: 'JA'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section 
      id="depoimentos" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-slate-950 border-slate-900'
      }`}
      aria-labelledby="testimonials-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            Quem Confia na CodeAccess
          </span>
          <h2 id="testimonials-title" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white mt-4">
            Parcerias Sólidas, Negócios Satisfeitos
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Descubra histórias reais de diretores de marketing e líderes de negócios que confiaram sua presença na internet ao nosso time técnico.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          {/* Chevron Left button - Keyboard Accessible */}
          <button
            onClick={handlePrev}
            className={`absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full border transition z-10 outline-none ${
              contrastMode === 'high-contrast'
                ? 'border-yellow-400 text-yellow-400 hover:bg-slate-900 focus:ring-4 focus:ring-white'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-350 hover:text-[#00df5d]'
            }`}
            title="Depoimento anterior"
            aria-label="Ver depoimento anterior"
            id="testimonial-carousel-prev"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Testimonial card content wrapper */}
          <div 
            className={`p-8 sm:p-12 rounded-3xl border relative transition-all duration-300 ${
              contrastMode === 'high-contrast'
                ? 'bg-black text-yellow-400 border-yellow-400'
                : 'bg-slate-900/40 border-slate-800/80'
            }`}
            role="region"
            aria-roledescription="depoimento"
            aria-label={`Depoimento de ${currentTestimonial.name} da empresa ${currentTestimonial.company}`}
          >
            {/* Quote SVG Background vector marker */}
            <Quote 
              className={`absolute top-6 right-8 h-12 w-12 opacity-5 ${
                contrastMode === 'high-contrast' ? 'text-yellow-400' : 'text-[#00df5d]'
              }`} 
              aria-hidden="true" 
            />

            {/* Stars Rating row */}
            <div className="flex items-center space-x-1 mb-6" aria-label="Avaliação: 5 de 5 estrelas">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400 flex-shrink-0" aria-hidden="true" />
              ))}
            </div>

            {/* Blockquote Body Paragraph */}
            <blockquote className="mb-8">
              <p className={`text-base sm:text-lg md:text-xl font-normal leading-relaxed italic ${
                contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-200'
              }`}>
                &ldquo;{currentTestimonial.text}&rdquo;
              </p>
            </blockquote>

            {/* Client Bio Footer */}
            <div className="flex items-center space-x-4 border-t border-slate-800/80 pt-6">
              
              {/* Initials profile circle representation */}
              <div className={`h-12 w-12 rounded-full font-bold text-sm tracking-wide flex items-center justify-center border ${
                contrastMode === 'high-contrast' 
                  ? 'border-yellow-400 text-yellow-400 bg-white/5' 
                  : 'bg-[#00df5d]/10 border-[#00df5d]/30 text-[#00df5d]'
              }`} aria-hidden="true">
                {currentTestimonial.avatarUrl}
              </div>

              <div>
                <cite className="font-bold text-white text-base not-italic block">{currentTestimonial.name}</cite>
                <span className="text-xs text-slate-400 font-medium block mt-0.5">
                  {currentTestimonial.role} &middot; <strong className="text-[#00df5d] font-semibold">{currentTestimonial.company}</strong>
                </span>
              </div>

            </div>

          </div>

          {/* Chevron Right button - Keyboard Accessible */}
          <button
            onClick={handleNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border transition z-10 outline-none ${
              contrastMode === 'high-contrast'
                ? 'border-yellow-400 text-yellow-400 hover:bg-slate-900 focus:ring-4 focus:ring-white'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-350 hover:text-[#00df5d]'
            }`}
            title="Próximo depoimento"
            aria-label="Ver próximo depoimento"
            id="testimonial-carousel-next"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>

        </div>

        {/* Carousel micro-dot indicators */}
        <div className="flex justify-center space-x-2 mt-6">
          {testimonials.map((test, index) => (
            <button
              key={test.id}
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 outline-none ${
                currentIndex === index
                  ? contrastMode === 'high-contrast'
                    ? 'w-6 bg-yellow-400'
                    : 'w-6 bg-[#00df5d]'
                  : 'w-2.5 bg-slate-800'
              }`}
              title={`Ir para depoimento ${index + 1}`}
              aria-label={`Visualizar depoimento ${index + 1}`}
              aria-current={currentIndex === index ? 'true' : 'false'}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
