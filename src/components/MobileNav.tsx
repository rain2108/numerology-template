import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface MobileNavProps {
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  children,
  className = '',
  ...props
}) => {
  const location = useLocation();

  const getActiveClass = (path: string) => {
    return location.pathname === path 
      ? 'text-primary border-b-2 border-primary' 
      : 'text-secondary';
  };

  const getIconFill = (path: string) => {
    return location.pathname === path ? "'FILL' 1" : "'FILL' 0";
  };

  return (
    <>
      {/* Bottom Navigation Bar (Mobile Filter Rule) */}
      <nav 
        className={`md:hidden fixed bottom-0 left-0 w-full bg-[#fef8f1]/90 backdrop-blur-xl border-t border-outline-variant/10 z-[60] px-4 py-2 ${className}`} 
        {...props}
      >
        <div className="flex justify-around items-center">
          <Link to="/" className={`flex flex-col items-center p-2 transition-colors ${getActiveClass('/')}`}>
            <span 
              className="material-symbols-outlined" 
              style={{ fontVariationSettings: getIconFill('/') }}
            >
              home
            </span>
            <span className="text-[9px] font-label uppercase mt-1 tracking-tighter">Home</span>
          </Link>
          <Link to="/results" className={`flex flex-col items-center p-2 transition-colors ${getActiveClass('/results')}`}>
            <span 
              className="material-symbols-outlined"
              style={{ fontVariationSettings: getIconFill('/results') }}
            >
              auto_stories
            </span>
            <span className="text-[9px] font-label uppercase mt-1 tracking-tighter">Readings</span>
          </Link>
          <Link to="/services" className={`flex flex-col items-center p-2 transition-colors ${getActiveClass('/services')}`}>
            <span 
              className="material-symbols-outlined"
              style={{ fontVariationSettings: getIconFill('/services') }}
            >
              star_rate
            </span>
            <span className="text-[9px] font-label uppercase mt-1 tracking-tighter">Services</span>
          </Link>
          <Link to="/academy" className={`flex flex-col items-center p-2 transition-colors ${getActiveClass('/academy')}`}>
            <span 
              className="material-symbols-outlined"
              style={{ fontVariationSettings: getIconFill('/academy') }}
            >
              school
            </span>
            <span className="text-[9px] font-label uppercase mt-1 tracking-tighter">Academy</span>
          </Link>
        </div>
        {children}
      </nav>
      {/* Spacer for Bottom Nav */}
      <div className="h-20 md:hidden"></div>
    </>
  );
};

export default MobileNav;
