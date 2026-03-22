import React from 'react';
import { useNavigate } from 'react-router-dom';
import { bentoItems } from '../data/mockData';

interface ServicesBentoProps {
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  children,
  className = '',
  ...props
}) => {
  const navigate = useNavigate();
  return (
    <section className={`py-24 bg-surface-container-low ${className}`} {...props}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-headline text-5xl text-on-surface">Sacred Numerology Modules</h2>
            <p className="text-on-surface-variant mt-4 text-lg">Detailed explorations into your unique vibration.</p>
          </div>
          <div onClick={() => navigate('/services')} className="text-tertiary font-bold tracking-widest text-xs uppercase cursor-pointer hover:underline">
            View All Readings
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
          {/* Featured Card */}
          <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-xl p-10 flex flex-col justify-between border-t-4 border-primary-container relative overflow-hidden group">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">{bentoItems[0].icon}</span>
              <h3 className="font-headline text-4xl mb-4">{bentoItems[0].title}</h3>
              <p className="text-on-surface-variant text-lg max-w-sm">{bentoItems[0].description}</p>
            </div>
            <button onClick={() => navigate(bentoItems[0].href || '/services')} className="mt-8 self-start px-6 py-3 rounded-full border border-outline-variant/30 text-primary font-bold group-hover:bg-primary group-hover:text-on-primary transition-all">
              {bentoItems[0].buttonText}
            </button>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 opacity-5">
              <span className="material-symbols-outlined text-[12rem]">schema</span>
            </div>
          </div>

          {/* Secondary Card */}
          <div className="md:col-span-2 bg-tertiary text-on-tertiary rounded-xl p-8 flex items-center gap-8 relative overflow-hidden">
            <div className="flex-1">
              <h3 className="font-headline text-2xl mb-2">{bentoItems[1].title}</h3>
              <p className="text-sm opacity-80">{bentoItems[1].description}</p>
              <button onClick={() => navigate(bentoItems[1].href || '/services')} className="mt-4 text-sm font-bold underline decoration-secondary-container underline-offset-4">
                {bentoItems[1].buttonText}
              </button>
            </div>
            <div className="w-24 h-24 bg-surface-container-highest/20 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">{bentoItems[1].icon}</span>
            </div>
          </div>

          {/* Small Cards */}
          {bentoItems.slice(2).map((item, idx) => (
            <div key={idx} onClick={() => navigate(item.href || '/services')} className="bg-surface-container-highest rounded-xl p-8 flex flex-col justify-between hover:bg-white transition-colors cursor-pointer group">
              <span className={`material-symbols-outlined text-3xl ${idx === 0 ? 'text-secondary' : 'text-primary'}`}>
                {item.icon}
              </span>
              <div>
                <h4 className="font-bold text-on-surface mb-1">{item.title}</h4>
                <p className="text-xs text-on-surface-variant">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {children}
    </section>
  );
};

export default ServicesBento;
