import React from 'react';
import { Link } from 'react-router-dom';
import { footerLinks } from '../data/mockData';

interface FooterProps {
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <footer className={`bg-slate-900 dark:bg-black w-full py-12 px-8 ${className}`} {...props}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
        <div className="text-xl font-headline text-orange-200 italic font-bold">
          <Link to="/">VedicVibe</Link>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {footerLinks.map((link, idx) => (
            <Link key={idx} to={link.href} className="text-slate-400 hover:text-white font-body text-sm tracking-wide transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="text-orange-400 dark:text-orange-500 font-body text-xs md:text-sm tracking-wide opacity-80 text-center md:text-right">
          &copy; 2024 VedicVibe Spiritual Numerology. All Rights Reserved. Owned by Transformis.
        </div>
      </div>
      {children}
    </footer>
  );
};

export default Footer;
