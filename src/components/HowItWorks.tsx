import React from 'react';
import { steps } from '../data/mockData';

interface HowItWorksProps {
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <section className={`py-24 bg-surface overflow-hidden relative ${className}`} {...props}>
      <div className="max-w-4xl mx-auto px-6 text-center mb-20">
        <h2 className="font-headline text-5xl mb-6">The Path of Enlightenment</h2>
        <p className="text-on-surface-variant text-lg">Three simple steps to decoding your cosmic signature.</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-[40px] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent"></div>
        
        <div className="grid md:grid-cols-3 gap-12 relative z-10">
          {steps.map((step, idx) => (
            <div key={idx} className="space-y-6 text-center group">
              <div className="w-20 h-20 mx-auto rounded-full bg-surface-container-lowest shadow-lg border border-outline-variant/10 flex items-center justify-center relative">
                <span className="text-primary font-headline text-3xl">{step.number}</span>
                <div className={`absolute inset-0 rounded-full border ${step.borderColorClass} scale-0 group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
              </div>
              <h3 className="font-headline text-2xl">{step.title}</h3>
              <p className="text-on-surface-variant text-sm px-8">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
};

export default HowItWorks;
