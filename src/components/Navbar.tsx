import * as React from 'react';
import { Link } from 'react-router-dom';
import { BannerMarquee } from './BannerMarquee';
import { navLinks } from '../data/mockData';

interface NavbarProps {
  children?: React.ReactNode;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  children,
  className = '',
  ...props
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50">
        <BannerMarquee />
        <nav className={`bg-surface/80 dark:bg-slate-950/80 backdrop-blur-xl w-full border-b border-outline-variant/10 shadow-sm ${className}`} {...props}>
          <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <span 
              className="material-symbols-outlined text-primary md:hidden cursor-pointer active:scale-90 transition-transform"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? 'close' : 'menu'}
            </span>
            <div className="text-2xl font-bold tracking-[0.1em] uppercase text-primary font-headline italic">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>NUMERAVEDA</Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <Link key={idx} to={link.href} className="text-on-surface-variant hover:text-primary font-label uppercase tracking-widest text-[10px] font-bold transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block px-6 py-2 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Free Ritual
            </button>
            <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/20 md:hidden">
              <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlCjwZZIGETlggc7Y48wmHWV7-jOxHbu4NqyJ6tfhnMz0CctmVrKUaLvCbFBLihjMiNXIrYcsjJqCO-Egebs-bdidNhRpiFraCc_6-Peustb5zSSVvspcCPiBqw7ORjsZ-vIMymkvBOSRZiXD7Tad8tNpdvCS2C2pzG9I4Su9spfIn7U0RVc6j0AT0p2DNHdbpHrqhrJ1HVMxlB64ReRSoI265NPmOoafXFFH3vHjeK2Y4wg3FbXUM9nDagZ_3RHaPL1DGRJmppVEP" />
            </div>
          </div>
        </div>
      </nav>
    </div>

    {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-on-surface/20 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      
      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed top-0 left-0 h-full w-[280px] bg-surface z-50 shadow-2xl transition-transform duration-300 ease-out md:hidden flex flex-col pt-20 px-6 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="space-y-6">
          {navLinks.map((link, idx) => (
            <Link 
              key={idx} 
              to={link.href} 
              className="flex items-center gap-4 text-on-surface hover:text-primary transition-colors py-2 border-b border-outline-variant/10"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="font-headline text-2xl italic">{link.label}</span>
              <span className="material-symbols-outlined ml-auto text-outline-variant scale-75">arrow_forward</span>
            </Link>
          ))}
        </div>
        
        <div className="mt-auto pb-10 space-y-4">
          <p className="font-label text-[10px] uppercase font-bold text-outline-variant tracking-widest">Connect with Guru</p>
          <div className="flex gap-4">
            {['instagram', 'youtube', 'facebook'].map(social => (
              <div key={social} className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-lg">{social === 'instagram' ? 'photo_camera' : social === 'youtube' ? 'play_circle' : 'chat'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {children}
    </>
  );
};

export default Navbar;
