import React, { useEffect, useRef } from 'react';
import { 
  Type, 
  Sparkles, 
  RotateCcw, 
  Eye, 
  Volume2, 
  Link as LinkIcon, 
  AlignLeft, 
  Bookmark, 
  Info,
  HelpCircle,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { AccessibilityState } from '../types';

interface AccessibilityToolbarProps {
  state: AccessibilityState;
  onChange: (updater: (prev: AccessibilityState) => AccessibilityState) => void;
}

export function AccessibilityToolbar({ state, onChange }: AccessibilityToolbarProps) {
  // TTS State to handle speech synthesis
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Content reader side effects
  useEffect(() => {
    if (!state.screenReaderActive) {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      return;
    }

    const speakText = (text: string) => {
      if (!synthRef.current || !text.trim()) return;
      synthRef.current.cancel(); // Stop old narration
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      utteranceRef.current = utterance;
      synthRef.current.speak(utterance);
    };

    // Add event listeners on hover/focus to read text
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Synthesize if it's text-bearing and does not contain massive children
      const text = target.innerText || target.getAttribute('aria-label') || target.getAttribute('title');
      if (text && (target.tagName === 'P' || target.tagName === 'H1' || target.tagName === 'H2' || target.tagName === 'H3' || target.tagName === 'SPAN' || target.tagName === 'A' || target.tagName === 'BUTTON' || target.tagName === 'LI')) {
        // Highlight the spoken element visually
        target.style.outline = '2px dashed #3b82f6';
        target.style.outlineOffset = '2px';
        
        // Timeout to optimize read timing on rapid scroll
        const speakTimeout = setTimeout(() => {
          speakText(text.slice(0, 200)); // limit preview length for fluid navigation
        }, 300);
        
        target.dataset.speakTimeoutId = String(speakTimeout);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const timeoutId = target.dataset.speakTimeoutId;
      if (timeoutId) {
        clearTimeout(Number(timeoutId));
      }
      target.style.outline = '';
    };

    // Listeners for accessibility
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [state.screenReaderActive]);

  // Set multipliers
  const increaseFont = () => {
    onChange(prev => ({
      ...prev,
      fontSizeFactor: Math.min(prev.fontSizeFactor + 0.1, 1.4)
    }));
  };

  const decreaseFont = () => {
    onChange(prev => ({
      ...prev,
      fontSizeFactor: Math.max(prev.fontSizeFactor - 0.1, 0.8)
    }));
  };

  const toggleContrast = (type: 'normal' | 'high-contrast' | 'dark-contrast') => {
    onChange(prev => ({
      ...prev,
      contrast: prev.contrast === type ? 'normal' : type
    }));
  };

  const toggleGrayscale = () => {
    onChange(prev => ({ ...prev, grayscale: !prev.grayscale }));
  };

  const toggleHighlightLinks = () => {
    onChange(prev => ({ ...prev, highlightLinks: !prev.highlightLinks }));
  };

  const toggleTextSpacing = () => {
    onChange(prev => ({ ...prev, textSpacing: !prev.textSpacing }));
  };

  const toggleDyslexiaFont = () => {
    onChange(prev => ({ ...prev, dyslexiaFont: !prev.dyslexiaFont }));
  };

  const toggleScreenReader = () => {
    onChange(prev => ({ ...prev, screenReaderActive: !prev.screenReaderActive }));
  };

  const resetAll = () => {
    onChange(() => ({
      fontSizeFactor: 1.0,
      contrast: 'normal',
      grayscale: false,
      highlightLinks: false,
      textSpacing: false,
      dyslexiaFont: false,
      screenReaderActive: false
    }));
  };

  return (
    <div 
      className={`w-full py-2.5 px-4 shadow-md sticky top-0 z-50 border-b flex flex-wrap items-center justify-between transition-all duration-300 ${
        state.contrast === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : state.contrast === 'dark-contrast'
            ? 'bg-slate-900 text-teal-300 border-teal-800'
            : 'bg-gradient-to-r from-blue-900 to-slate-900 text-slate-100 border-slate-800'
      }`}
      role="region"
      aria-label="Barra de Acessibilidade Digital"
      id="accessibility-toolbar"
    >
      {/* Skip Link Helper for keyboard users */}
      <a 
        href="#main-content" 
        className="skip-to-content-link"
        id="btn-skip-content"
      >
        Ir diretamente para o conteúdo principal [Teclar Enter]
      </a>

      {/* Brand logo mini-title */}
      <div className="flex items-center space-x-3 my-1">
        <Sparkles className="h-5 w-5 text-[#00df5d]" aria-hidden="true" />
        <span className="font-display font-bold text-sm tracking-wide uppercase">
          Acessibilidade Digital Ativa
        </span>
        <span className="hidden lg:inline bg-[#00df5d]/10 text-[#00df5d] text-[10px] uppercase font-mono px-2 py-0.5 rounded border border-[#00df5d]/20">
          WCAG 2.2 AA & eMAG
        </span>
      </div>

      {/* Controls Container */}
      <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
        {/* Font resize buttons */}
        <div className="flex items-center bg-slate-800/60 rounded p-0.5 border border-slate-700/50" role="group" aria-label="Tamanho da Fonte">
          <button
            onClick={decreaseFont}
            className="px-2 py-1 text-xs font-semibold hover:bg-slate-700 rounded transition"
            title="Reduzir texto (A-)"
            aria-label="Reduzir tamanho da fonte"
            id="accessibility-font-minus"
          >
            A-
          </button>
          <span className="px-1.5 text-xs font-mono" aria-hidden="true">
            {Math.round(state.fontSizeFactor * 100)}%
          </span>
          <button
            onClick={increaseFont}
            className="px-2 py-1 text-xs font-semibold hover:bg-slate-700 rounded transition"
            title="Aumentar texto (A+)"
            aria-label="Aumentar tamanho da fonte"
            id="accessibility-font-plus"
          >
            A+
          </button>
        </div>

        {/* Contrast Toggles */}
        <button
          onClick={() => toggleContrast('high-contrast')}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.contrast === 'high-contrast'
              ? 'bg-yellow-400 text-black border-yellow-500 font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Ativar Alto Contraste para máxima legibilidade"
          aria-label="Alternar Alto Contraste"
          aria-pressed={state.contrast === 'high-contrast'}
          id="accessibility-high-contrast"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Alto Contraste</span>
        </button>

        <button
          onClick={() => toggleContrast('dark-contrast')}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.contrast === 'dark-contrast'
              ? 'bg-teal-400 text-black border-teal-500 font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Tema Conforto Escuro"
          aria-label="Alternar Contraste Escuro"
          aria-pressed={state.contrast === 'dark-contrast'}
          id="accessibility-dark-contrast"
        >
          <Eye className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
          <span>Contraste Escuro</span>
        </button>

        {/* Grayscale Toggle */}
        <button
          onClick={toggleGrayscale}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.grayscale
              ? 'bg-slate-100 text-black border-white font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Ativar escala de cinza para reduzir distrações cromáticas"
          aria-label="Alternar Escala de Cinza"
          aria-pressed={state.grayscale}
          id="accessibility-grayscale"
        >
          <AlignLeft className="h-3.5 w-3.5 text-pink-400 rotate-90" aria-hidden="true" />
          <span>Preto e Branco</span>
        </button>

        {/* Highlight Links */}
        <button
          onClick={toggleHighlightLinks}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.highlightLinks
              ? 'bg-[#00df5d] text-slate-950 border-[#00df5d] font-bold shadow-md shadow-[#00df5d]/25'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Visualizar destaques verdes em links e botões clicáveis"
          aria-label="Alternar Destaques de Links"
          aria-pressed={state.highlightLinks}
          id="accessibility-links"
        >
          <LinkIcon className="h-3.5 w-3.5 text-[#00df5d]" aria-hidden="true" />
          <span>Destacar Links</span>
        </button>

        {/* Wide Text Spacing */}
        <button
          onClick={toggleTextSpacing}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.textSpacing
              ? 'bg-sky-500 text-blue-950 border-sky-400 font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Expandir espaçamento entre letras, palavras e linhas"
          aria-label="Alternar Espaçamento de Texto"
          aria-pressed={state.textSpacing}
          id="accessibility-text-spacing"
        >
          <AlignLeft className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>Espaçamento</span>
        </button>

        {/* Dyslexia Typeface helper */}
        <button
          onClick={toggleDyslexiaFont}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.dyslexiaFont
              ? 'bg-teal-500 text-blue-950 border-teal-400 font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Alternar para fonte com alta legibilidade (Georgia)"
          aria-label="Alternar Fonte para Dislexia"
          aria-pressed={state.dyslexiaFont}
          id="accessibility-dyslexia"
        >
          <Type className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
          <span>Fonte Dislexia</span>
        </button>

        {/* Custom content reader TTS toggle */}
        <button
          onClick={toggleScreenReader}
          className={`flex items-center space-x-1 px-2.5 py-1 text-xs rounded transition border ${
            state.screenReaderActive
              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100'
          }`}
          title="Ativar Leitor de Conteúdo por voz (Passe o mouse ou clique sobre qualquer texto para ler)"
          aria-label="Alternar Leitor de Voz"
          aria-pressed={state.screenReaderActive}
          id="accessibility-tts"
        >
          <Volume2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>Leitor de Voz</span>
        </button>
        
        {/* Reset Toolbar parameters */}
        <button
          onClick={resetAll}
          className="flex items-center space-x-1 px-2 py-1 text-xs bg-red-950 hover:bg-red-900 border border-red-800 text-red-200 rounded transition font-medium"
          title="Restaurar todas as configurações originais de acessibilidade"
          aria-label="Resetar configurações de acessibilidade"
          id="accessibility-reset"
        >
          <RotateCcw className="h-3.5 w-3.5 text-red-300" aria-hidden="true" />
          <span className="hidden sm:inline">Resetar</span>
        </button>
      </div>

      {/* Mini notification banner if reader active */}
      {state.screenReaderActive && (
        <div className="w-full mt-1 px-2 py-0.5 rounded text-[11px] bg-amber-500/10 border border-amber-500/20 text-amber-300 text-center flex items-center justify-center space-x-1 flex-shrink-0 animate-pulse">
          <Info className="h-3 w-3" aria-hidden="true" />
          <span><strong>Modo Leitor Ativo:</strong> Passe o mouse ou dê foco em qualquer elemento de texto para ouvir a locução digital.</span>
        </div>
      )}
    </div>
  );
}
