import { memo } from 'react';

const StaticLogo = memo(function StaticLogo({ className = 'h-9 w-9' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="INNOVERSE logo"
    >
      <circle cx="50" cy="50" r="42" fill="url(#grad)" />
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0%" stopColor="#D902EE" />
          <stop offset="50%" stopColor="#00F0FF" />
          <stop offset="100%" stopColor="#7B2FF6" />
        </linearGradient>
      </defs>
    </svg>
  );
});

function AnimatedLogo({ className = 'h-48 w-48 sm:h-60 sm:w-60' }) {
  return (
    <div className="relative flex items-center justify-center animate-logo-in">
      <div
        aria-hidden="true"
        className="absolute -inset-[18%] rounded-full opacity-70 animate-logo-spin"
        style={{
          background:
            'conic-gradient(from 0deg, #D902EE, transparent 35%, transparent 65%, #D902EE)',
          filter: 'blur(2px)',
          maskImage: 'radial-gradient(closest-side, transparent 78%, black 80%)',
          WebkitMaskImage: 'radial-gradient(closest-side, transparent 78%, black 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -inset-[25%] rounded-full bg-[#D902EE] opacity-30 blur-3xl animate-logo-glow"
      />
      <div
        className={`relative z-10 flex items-center justify-center select-none animate-logo-float ${className}`}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="INNOVERSE logo"
        >
          <circle cx="50" cy="50" r="42" fill="url(#grad)" />
          <def>
            <linearGradient id="grad" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#D902EE" />
              <stop offset="50%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#7B2FF6" />
            </linearGradient>
          </def>
        </svg>
      </div>
    </div>
  );
}

export default function Logo({ variant = 'static', className }) {
  return variant === 'animated' ? (
    <AnimatedLogo className={className} />
  ) : (
    <StaticLogo className={className} />
  );
}
