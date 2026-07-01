import { useEffect } from 'react';

declare global {
  interface Window {
    VLibras?: {
      Widget: new (url: string) => any;
    };
  }
}

export function VlibrasWidget() {
  useEffect(() => {
    // 1. Check if the government translator container already exists in DOM
    const existingVw = document.querySelector('[vw]');
    if (!existingVw) {
      const vwDiv = document.createElement('div');
      vwDiv.setAttribute('vw', 'true');
      vwDiv.className = 'enabled';
      // Set inline CSS to keep it neat and floating beautifully above custom design layers
      vwDiv.style.position = 'fixed';
      vwDiv.style.right = '20px';
      vwDiv.style.bottom = '100px';
      vwDiv.style.zIndex = '99999';
      vwDiv.style.pointerEvents = 'auto';

      vwDiv.innerHTML = `
        <div vw-access-button="true" class="active"></div>
        <div vw-plugin-wrapper="true">
          <div class="vw-plugin-top-wrapper"></div>
        </div>
      `;
      document.body.appendChild(vwDiv);
    }

    // 2. Load the official Federal government JS bundle
    const scriptId = 'vlibras-plugin-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
      script.async = true;
      document.body.appendChild(script);
    }

    // Initialize the widget once the script is loaded
    const initWidget = () => {
      try {
        if (window.VLibras) {
          new window.VLibras.Widget('https://vlibras.gov.br/app');
        }
      } catch (e) {
        console.warn('Falha ao inicializar o VLibras Widget:', e);
      }
    };

    if (script.dataset.loaded === 'true' || window.VLibras) {
      initWidget();
    } else {
      script.addEventListener('load', () => {
        script!.dataset.loaded = 'true';
        initWidget();
      });
    }

    return () => {
      // In a live environment we keep it persistent across the app cycle 
      // but let's make sure it degrades gracefully should the component clean up
    };
  }, []);

  return null; // Side effect widget
}
