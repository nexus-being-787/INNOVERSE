import { memo } from 'react';
import logoSrc from '../assets/innoverse-logo.png';

/**
 * variant="static"   -> zero-animation render. Used everywhere except Home
 *                       (Navbar, register form, admin) so route switching stays instant.
 * variant="animated" -> glow/float hero treatment. Home page only.
 * Defaults to "static" so any page that forgets to pass a variant gets the fast path.
 */

const StaticLogo = memo(function StaticLogo({ className = 'h-9 w-9' }) {
    return (
        <img
        src={logoSrc}
        alt="INNOVERSE"
        width={40}
        height={40}
        loading="eager"
        decoding="async"
        draggable={false}
        className={className}
        />
    );
});

function AnimatedLogo({ className = 'h-48 w-48 sm:h-60 sm:w-60' }) {
    return (
        <div className="relative flex items-center justify-center animate-logo-in">
        {/* rotating twin-blade ring, echoes the logo's own gradient */}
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
        {/* pulsing magenta halo */}
        <div
        aria-hidden="true"
        className="absolute -inset-[25%] rounded-full bg-[#D902EE] opacity-30 blur-3xl animate-logo-glow"
        />
        <img
        src={logoSrc}
        alt="INNOVERSE"
        width={240}
        height={240}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className={`relative z-10 select-none animate-logo-float ${className}`}
        />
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
