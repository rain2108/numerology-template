import React from 'react';
import { useNavigate } from 'react-router-dom';

interface CTASectionProps {
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  children,
  className = '',
  ...props
}) => {
  const navigate = useNavigate();
  return (
    <section className={`py-24 px-6 ${className}`} {...props}>
      <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWysouST_Yl1LGJ-E4JqUcEjEImpznIqKCfyFINDd-PXlhFbmPyUGh2NiAY_vdw7d8VYw6csdHh3ZFdA1SzY3BKvbV9ijU0DSe7SW1Rkx3jFA9NObjeNVLjk_PG90qThPTQWdU4WrivIXLZ-mrrjrNkAp9Tb4M8OQOkfJezeX6i_CWM_hn_9jRtlkbZeV9Yqs-1AyQEm2bprHsaG4tCedPXV3LBOfjZzKk-IzgYcQaQjJptDcfhX49C-UUpymSVX-j2LMj7OV795zU" 
          alt="Meditation and spiritual energy" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-on-surface/60 backdrop-blur-sm"></div>
        <div className="relative z-10 py-20 px-12 text-center text-on-primary">
          <h2 className="font-headline text-4xl md:text-6xl mb-8">Ready to meet your true self?</h2>
          <p className="text-lg md:text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            The universe doesn't speak in words; it speaks in the vibration of numbers. Listen to what it has to say about you.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <button onClick={() => navigate('/results')} className="bg-secondary-container text-on-secondary-container px-10 py-5 rounded-full font-bold text-lg hover:bg-primary-container transition-colors shadow-xl">
              Start Your Transformation
            </button>
            <button onClick={() => navigate('/academy')} className="border border-white/30 backdrop-blur-md px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
              Join the Academy
            </button>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
};

export default CTASection;
