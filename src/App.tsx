import { useState } from 'react';
import { AccessibilityState } from './types';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AccessibilitySection } from './components/AccessibilitySection';
import { Portfolio } from './components/Portfolio';
import { ProcessTimeline } from './components/ProcessTimeline';
import { MarketingFocus } from './components/MarketingFocus';
import { Testimonials } from './components/Testimonials';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { VlibrasWidget } from './components/VlibrasWidget';

export default function App() {
  const [accessState, setAccessState] = useState<AccessibilityState>({
    fontSizeFactor: 1.0,
    contrast: 'normal',
    grayscale: false,
    highlightLinks: false,
    textSpacing: false,
    dyslexiaFont: false,
    screenReaderActive: false
  });

  const [selectedService, setSelectedService] = useState<string>('');

  const getThemeClasses = () => {
    let classes = '';

    // Standard Theme Modes according to Accessibility options
    if (accessState.contrast === 'high-contrast') {
      classes += ' bg-black text-yellow-400';
    } else if (accessState.contrast === 'dark-contrast') {
      classes += ' bg-slate-950 text-slate-100';
    } else {
      classes += ' bg-slate-950 text-slate-100';
    }

    // Interactive helper additions
    if (accessState.grayscale) {
      classes += ' accessibility-grayscale';
    }
    if (accessState.highlightLinks) {
      classes += ' accessibility-highlight-links';
    }
    if (accessState.textSpacing) {
      classes += ' accessibility-spacing';
    }
    if (accessState.dyslexiaFont) {
      classes += ' accessibility-dyslexic';
    }

    return classes;
  };

  const handleCardServiceSelect = (title: string) => {
    setSelectedService(title);
  };

  return (
    <div 
      className={`min-h-screen flex flex-col font-sans antialiased transition-all duration-300 ${getThemeClasses()}`}
      style={{ fontSize: `${accessState.fontSizeFactor}rem` }}
    >
      {/* 1. Advanced Web Accessibility Toolbar (Sticky on top) */}
      <AccessibilityToolbar 
        state={accessState} 
        onChange={setAccessState} 
      />

      {/* 2. Responsive Core Navigation Header */}
      <Navbar 
        contrastMode={accessState.contrast} 
      />

      {/* 3. Main Content Landmark (Screen Reader Target) */}
      <main 
        id="main-content" 
        tabIndex={-1} 
        className="flex-1 outline-none focus:ring-0"
      >
        {/* Hero Segment */}
        <Hero 
          contrastMode={accessState.contrast} 
        />

        {/* Services Segment */}
        <Services 
          contrastMode={accessState.contrast} 
          onSelectService={handleCardServiceSelect} 
        />

        {/* Accessibility Segment */}
        <AccessibilitySection 
          contrastMode={accessState.contrast} 
        />

        {/* Success Stories Segment */}
        <Portfolio 
          contrastMode={accessState.contrast} 
        />

        {/* Process Timeline Segment */}
        <ProcessTimeline 
          contrastMode={accessState.contrast} 
        />

        {/* Google & Meta Ads Performance Segment */}
        <MarketingFocus 
          contrastMode={accessState.contrast} 
        />

        {/* Testimonials Segment */}
        <Testimonials 
          contrastMode={accessState.contrast} 
        />

        {/* Lead Intake Form and Embedded Google Map */}
        <ContactForm 
          contrastMode={accessState.contrast} 
          preselectedService={selectedService}
        />
      </main>

      {/* 4. Footer & Legal stamps */}
      <Footer 
        contrastMode={accessState.contrast} 
      />

      {/* 5. Government-standard Sign Language interactive translator widget */}
      <VlibrasWidget />
    </div>
  );
}
