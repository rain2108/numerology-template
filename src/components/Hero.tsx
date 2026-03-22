import * as React from 'react';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  children?: React.ReactNode;
  className?: string;
}

export const Hero = ({
  children,
  className = '',
  ...props
}: HeroProps) => {
  const navigate = useNavigate();
  return (
    <main className={`relative overflow-hidden min-h-[751px] md:min-h-[921px] flex items-center md:jali-pattern ${className}`} {...props}>
      {/* Background for Mobile V2 */}
      <div className="absolute inset-0 z-0 md:hidden">
        <img 
          alt="" 
          className="w-full h-full object-cover opacity-30 grayscale-[0.5] contrast-[1.1]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHrpCXnTMLMZvmi_7JSgdM3GR2nqbS-SscHPIhZQInV6Xejgt-_-M7FqG967GBamuWJidIL-IW9beLLNwUD85BNRfcUKOSU5U_g1r8ZA_8hGyVctl_jQ8uCtvA0Lha-4fORAGwJtVC4bD879Dg7dsedL_wZ3EGx4FcpMWu925DbJTUaE8JCHKJLcaDGEaLXLy0RRHN0P7-GHDcm1ID-xyQSoBfRB1veAqRi0b52zv2wXKbgRZkQv__oWZDz7eZ4zUpjGt2Pj1XrBJr" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface-container-low"></div>
      </div>
      
      {/* Jali pattern for Mobile */}
      <div className="absolute inset-0 jali-pattern pointer-events-none opacity-40 md:hidden"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full text-center md:text-left">
        <div className="space-y-8 animate-fade-in flex flex-col items-center md:items-start">
          <div className="inline-flex items-center gap-2 bg-primary-fixed px-4 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-primary scale-75">auto_awesome</span>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-on-primary-fixed-variant">Unlock Your Destiny</span>
          </div>
          <h1 className="font-headline text-5xl md:text-8xl text-on-surface leading-[1.1] tracking-tight">
            Your Path, <br className="hidden md:block"/>
            <span className="italic text-tertiary">Written in Numbers.</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed">
            Ancient Vedic wisdom meets modern mathematical precision. Decode the cosmic blueprint of your life path, soul urge, and karmic destiny.
          </p>
          <div className="flex flex-col md:flex-row gap-4 pt-4 w-full md:w-auto">
            <button 
              onClick={() => navigate('/results')} 
              className="px-8 py-4 rounded-full cta-gradient text-on-primary font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform w-full md:w-auto text-center"
            >
              Get Your Free Reading
            </button>
            <button 
              onClick={() => navigate('/services')} 
              className="px-8 py-4 rounded-full border border-outline-variant/30 text-secondary font-bold text-lg flex items-center justify-center gap-2 hover:bg-surface-container transition-colors w-full md:w-auto"
            >
              How it works
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="hidden md:flex relative justify-center items-center">
          {/* Abstract Mandala Art Piece */}
          <div className="relative w-full aspect-square max-w-xl scale-90 lg:scale-100">
            <div className="absolute inset-0 rounded-full border-[1px] border-outline-variant/20 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-8 rounded-full border-[1px] border-primary-container/30 animate-[spin_25s_linear_reverse_infinite]"></div>
            <div className="absolute inset-16 rounded-full bg-surface-container shadow-2xl overflow-hidden flex items-center justify-center border-[8px] border-surface mandala-container cursor-pointer transition-shadow hover:shadow-primary/30 group">
              {/* Outer Layer Mandala */}
              <div className="absolute inset-0 opacity-40 animate-rotate-cw group-hover:[animation-duration:10s]">
                <svg className="w-full h-full text-primary/40" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeDasharray="1 2" strokeWidth="0.5"></circle>
                  <path d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z" fill="currentColor"></path>
                </svg>
              </div>
              {/* Middle Layer Mandala */}
              <div className="absolute inset-4 opacity-60 animate-rotate-ccw group-hover:[animation-duration:12s]">
                <svg className="w-full h-full text-tertiary/30" viewBox="0 0 100 100">
                  <path d="M50 10 A40 40 0 0 1 90 50 A40 40 0 0 1 50 90 A40 40 0 0 1 10 50 A40 40 0 0 1 50 10" fill="none" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1"></path>
                  <circle cx="50" cy="50" fill="currentColor" opacity="0.2" r="20"></circle>
                </svg>
              </div>
              {/* Inner Core */}
              <div className="absolute inset-12 bg-white rounded-full flex items-center justify-center shadow-inner animate-pulse">
                <span className="material-symbols-outlined text-primary text-5xl">incomplete_circle</span>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgkjK-cc_JHIt1xHD6uZ8XJYsZpfRzhEoCVqGA8jN0wuONdQmLTZm4ZQdHjnlJ5SsAgXmfOTOVBnUUVY7ciFiPUDpg5QqqbLsg_MY_NCEeOhrP5uA-WWWT1-8MDaiWzkuYglGc64kxLrsCM1SFTKLLcI6_n-X-9YsxjgZluV49sZTgqCd6RhhqSxYqcZsga34tljDQ2A-k85Q0CJWse2EU7wX-hMjuDHhT6sYV0TAZPpk5oOWngMA0_AsGDs83GHrCg7VDm6EJ2PlV" 
                alt="Cosmic spiritual pattern" 
                className="w-full h-full object-cover opacity-20 absolute pointer-events-none" 
              />
            </div>

            {/* Floating Insight Chips */}
            <div className="absolute top-0 right-0 p-6 bg-surface-container-lowest shadow-xl rounded-2xl border-t-4 border-primary-container max-w-[180px] animate-float overflow-hidden">
              <div className="insight-primary">
                <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1">Current Transit</p>
                <p className="font-headline text-2xl text-on-surface">Golden Era</p>
              </div>
              <div className="insight-secondary absolute inset-6 flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-widest text-tertiary font-bold mb-1">Next Cycle</p>
                <p className="font-headline text-2xl text-on-surface">Aura Alignment</p>
              </div>
            </div>
            
            <div className="absolute bottom-10 -left-10 p-6 bg-tertiary text-on-tertiary shadow-xl rounded-2xl max-w-[160px] animate-float [animation-delay:1.5s] overflow-hidden">
              <div className="insight-primary text-center">
                <p className="text-[10px] uppercase tracking-widest opacity-80 font-bold mb-1">Life Path</p>
                <p className="font-headline text-3xl">7</p>
                <p className="text-xs opacity-90 mt-1">The Seeker</p>
              </div>
              <div className="insight-secondary absolute inset-0 flex flex-col items-center justify-center bg-tertiary p-4 text-center">
                <span className="material-symbols-outlined text-secondary-container mb-1">spa</span>
                <p className="text-[10px] uppercase tracking-widest font-bold">Karma</p>
                <p className="font-headline text-xl">Debt Clear</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Background Element */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary-container/10 rounded-full blur-3xl hidden md:block"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-tertiary-container/10 rounded-full blur-3xl hidden md:block"></div>
      {children}
    </main>
  );
};

export default Hero;
