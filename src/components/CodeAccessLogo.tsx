import React from 'react';

interface CodeAccessLogoProps {
  className?: string;
  colors?: 'original' | 'high-contrast';
  hideText?: boolean;
}

export function CodeAccessLogo({ className = 'h-10', colors = 'original', hideText = false }: CodeAccessLogoProps) {
  const isHighContrast = colors === 'high-contrast';
  
  // Custom precise blue and green gradients to match the logo colors perfectly
  const blueStart = '#0052cc';
  const blueEnd = '#00a3ff';
  const greenStart = '#00df5d';
  const greenEnd = '#00b341';

  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      {/* Interlocking curly bracket loops + digital wave SVG */}
      <svg 
        viewBox="0 0 160 120" 
        className="h-full w-auto" 
        aria-hidden="true"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="blueGrad" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isHighContrast ? '#ffff00' : blueStart} />
            <stop offset="100%" stopColor={isHighContrast ? '#ffff00' : blueEnd} />
          </linearGradient>
          <linearGradient id="greenGrad" x1="60" y1="20" x2="140" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isHighContrast ? '#ffff00' : greenStart} />
            <stop offset="100%" stopColor={isHighContrast ? '#ffff00' : greenEnd} />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Connection Waves (Digital Signal/Marketing Wave in top right) */}
        <path 
          d="M 102 38 A 22 22 0 0 1 124 16" 
          stroke={isHighContrast ? '#ffff00' : greenStart} 
          strokeWidth="4" 
          strokeLinecap="round" 
        />
        <path 
          d="M 102 26 A 34 34 0 0 1 136 -8" 
          stroke={isHighContrast ? '#ffff00' : greenStart} 
          strokeWidth="4.5" 
          strokeLinecap="round" 
          opacity="0.85"
        />
        <path 
          d="M 102 14 A 46 46 0 0 1 148 -32" 
          stroke={isHighContrast ? '#ffff00' : blueStart} 
          strokeWidth="5" 
          strokeLinecap="round" 
          opacity="0.6"
        />

        {/* LEFT SYMBOL: Blue Curly Brace Loop "{" */}
        <g stroke="url(#blueGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          {/* Main vertical arc with brace center indentation */}
          <path d="M 68 30 C 50 30, 42 36, 42 46 C 42 54, 46 56, 34 60 C 46 64, 42 66, 42 74 C 42 84, 50 90, 68 90" />
          
          {/* Inner reinforcing interlocking tech circle slice */}
          <path d="M 64 30 A 30 30 0 0 0 44 80 C 48 76, 52 72, 60 72" strokeWidth="4.5" opacity="0.9" />
          
          {/* Blue interlocking link connector */}
          <path d="M 68 30 C 84 30, 92 42, 84 56 C 81 61, 74 65, 68 64" strokeWidth="5.5" />
        </g>

        {/* RIGHT SYMBOL: Green Curly Brace Loop "}" interlocked */}
        <g stroke="url(#greenGrad)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          {/* Main vertical arc with brace center indentation */}
          <path d="M 88 30 C 106 30, 114 36, 114 46 C 114 54, 110 56, 122 60 C 110 64, 114 66, 114 74 C 114 84, 106 90, 88 90" />
          
          {/* Inner reinforcing interlocking green tech circle slice */}
          <path d="M 92 90 A 30 30 0 0 0 112 40 C 108 44, 104 48, 96 48" strokeWidth="4.5" opacity="0.9" />

          {/* Green interlocking link connector going through the blue circle */}
          <path d="M 88 90 C 72 90, 64 78, 72 64 C 75 59, 82 55, 88 56" strokeWidth="5.5" />
        </g>
        
        {/* Glow dots inside the core intersection to symbolize tech & connection */}
        <circle cx="78" cy="60" r="4.5" fill={isHighContrast ? '#ffff00' : '#ffffff'} filter="url(#glow)" />
      </svg>

      {!hideText && (
        <div className="flex flex-col justify-center select-none">
          <div className="font-display font-extrabold text-xl sm:text-2xl tracking-tight leading-none">
            {isHighContrast ? (
              <span className="text-yellow-400">CodeAccess</span>
            ) : (
              <>
                <span className="text-white">Code</span>
                <span className="text-[#00df5d]">Access</span>
              </>
            )}
          </div>
          <span className={`text-[9px] tracking-[0.14em] font-mono leading-none mt-1 uppercase ${
            isHighContrast ? 'text-yellow-300' : 'text-slate-400'
          }`}>
            Connecting Tech & Marketing
          </span>
        </div>
      )}
    </div>
  );
}
