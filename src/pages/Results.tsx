import * as React from 'react';

interface ResultsProps {
  children?: React.ReactNode;
  className?: string;
}

export const Results = ({
  children,
  className = '',
  ...props
}: ResultsProps) => {
  return (
    <div className={`relative min-h-screen pb-32 ${className}`} {...props}>
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 jali-pattern pointer-events-none -z-10 opacity-15 md:opacity-40"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 mandala-bg md:bg-primary-container/10 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 -right-24 w-64 h-64 bg-tertiary-container/10 rounded-full blur-3xl hidden md:block"></div>
      
      <div className="max-w-7xl mx-auto px-6 pt-24 md:pt-12">
        {/* Hero Section */}
        <section className="mb-12 md:mb-16 text-center">
          <span className="font-label text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-secondary mb-3 md:mb-4 block">Your Cosmic Alignment</span>
          <h1 className="font-headline text-4xl md:text-7xl font-bold text-on-surface leading-tight mb-4 md:mb-6 tracking-tight">The Sacred Blueprints of Your Soul</h1>
          <p className="text-on-surface-variant font-body leading-relaxed max-w-2xl mx-auto opacity-80 md:text-lg">
            Ancient Vedic wisdom meets modern mathematical precision. Decode the cosmic blueprint of your life path, soul urge, and karmic destiny.
          </p>
        </section>

        {/* Bento Grid Results */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-8 mb-12 md:mb-20">
          {/* Life Path 7 - Large Feature Card */}
          <div className="col-span-2 md:col-span-8 bg-surface-container-lowest rounded-xl p-6 md:p-8 border-t-4 border-primary shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
            <div className="absolute -bottom-4 -right-4 opacity-5 text-primary group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-9xl">auto_awesome</span>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10 items-start">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mb-2 md:mb-4">
                  <span className="font-headline text-4xl md:text-6xl font-bold text-primary">7</span>
                </div>
                <span className="font-label text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary bg-primary-container/20 px-3 py-1 rounded-full md:bg-transparent md:px-0 md:py-0 md:text-secondary">Life Path</span>
              </div>
              <div className="flex-1">
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-2 md:mb-4">The Seeker of Hidden Truths</h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4 md:mb-6">
                  You are destined to pierce the veil of illusions. Your path is one of deep introspection, spiritual philosophy, and the relentless pursuit of universal wisdom.
                </p>
                <div className="grid grid-cols-2 gap-4 hidden md:grid">
                  <div className="bg-surface-container-low p-4 rounded-lg">
                    <span className="block text-xs font-label uppercase text-secondary mb-1">Core Power</span>
                    <span className="font-medium text-sm">Intuitive Analysis</span>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-lg">
                    <span className="block text-xs font-label uppercase text-secondary mb-1">Karmic Lesson</span>
                    <span className="font-medium text-sm">Trusting Intuition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Destiny 5 - Secondary Accent Card */}
          <div className="col-span-1 md:col-span-4 bg-surface-container-low md:bg-surface-container-lowest rounded-xl p-5 md:p-8 relative group overflow-hidden border-t-4 border-tertiary">
            <div className="flex justify-between items-start mb-4 md:mb-6">
              <div className="w-10 h-10 rounded-full bg-secondary-container/30 md:hidden flex items-center justify-center text-secondary">
                <span className="font-headline text-xl font-bold">5</span>
              </div>
              <span className="font-label text-[10px] md:text-xs font-bold uppercase tracking-widest text-secondary md:text-tertiary">Destiny</span>
              <span className="material-symbols-outlined text-tertiary hidden md:block">stars</span>
            </div>
            <h3 className="font-headline text-lg md:text-2xl font-bold text-on-surface">The Catalyst</h3>
            <p className="text-[11px] md:text-sm text-on-surface-variant mt-2 md:mt-4 leading-tight md:leading-relaxed opacity-75">
              Born to bring change, freedom, and dynamic movement to every sphere you touch.
            </p>
            <div className="mt-8 hidden md:block">
              <div className="text-5xl font-headline font-bold text-tertiary">5</div>
              <div className="h-1 w-full bg-surface-container-high mt-4 rounded-full overflow-hidden">
                <div className="h-full bg-tertiary w-3/4 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Soul Urge 11 - Royal Indigo Accent */}
          <div className="col-span-1 md:col-span-4 bg-surface-container-low md:bg-surface-container-lowest rounded-xl p-5 md:p-8 relative overflow-hidden border-t-4 border-secondary-container md:border-secondary-container">
            <div className="flex justify-between items-start mb-4 md:mb-6">
              <div className="w-10 h-10 rounded-full bg-tertiary-container/30 md:hidden flex items-center justify-center text-tertiary">
                <span className="font-headline text-xl font-bold">11</span>
              </div>
              <span className="font-label text-[10px] md:text-xs font-bold uppercase tracking-widest text-tertiary md:text-secondary">Soul Urge</span>
              <span className="material-symbols-outlined text-secondary hidden md:block">favorite</span>
            </div>
            <h3 className="font-headline text-lg md:text-2xl font-bold text-on-surface">The Illuminator</h3>
            <p className="text-[11px] md:text-sm text-on-surface-variant mt-2 md:mt-4 leading-tight md:leading-relaxed opacity-75">
              A master vibration driving your inner longing for spiritual enlightenment and intuitive mastery.
            </p>
            <div className="mt-8 hidden md:block">
              <div className="text-5xl font-headline font-bold text-secondary">11</div>
            </div>
          </div>

          {/* Maturity 8 - Full Width Subtle */}
          <div className="col-span-2 md:col-span-4 bg-surface-container-highest/40 md:bg-tertiary md:text-on-tertiary rounded-xl p-6 md:p-8 flex items-center md:flex-col md:items-start gap-6 shadow-sm">
            <div className="flex-shrink-0 w-14 h-14 md:w-auto md:h-auto rounded-full border border-outline-variant/30 md:border-none flex items-center justify-center text-on-surface md:text-white mb-0 md:mb-4">
              <span className="font-headline text-2xl md:text-5xl font-bold">8</span>
            </div>
            <div>
              <h4 className="font-label text-[10px] md:text-xs font-bold uppercase tracking-widest text-on-surface-variant md:text-tertiary-fixed mb-1 md:mb-6">Maturity</h4>
              <h3 className="font-headline text-xl font-bold text-on-surface md:text-white">Material Mastery</h3>
              <p className="text-xs md:text-sm text-on-surface-variant md:text-tertiary-fixed mt-1 italic md:not-italic md:opacity-80">
                The integration of spiritual power with earthly abundance as you age.
              </p>
            </div>
          </div>
        </div>

        {/* Quote Block */}
        <div className="mt-12 mb-16 md:my-24 px-4 text-center max-w-2xl mx-auto">
          <span className="material-symbols-outlined text-tertiary/40 text-4xl mb-4">format_quote</span>
          <p className="font-headline text-xl md:text-3xl italic text-tertiary font-medium leading-relaxed">
            "Numbers are the universal language offered by the deity to humans as confirmation of the truth."
          </p>
          <p className="font-label text-[10px] md:text-xs uppercase tracking-widest text-on-surface-variant mt-4 opacity-60">— St. Augustine</p>
        </div>

        {/* CTA Section */}
        <section className="bg-surface-container-lowest rounded-2xl p-8 md:p-12 border border-outline-variant/20 shadow-xl shadow-[#1d1b17]/5 text-center relative overflow-hidden transition-transform hover:scale-[1.01]">
          <div className="absolute inset-0 jali-pattern pointer-events-none opacity-10"></div>
          <div className="relative z-10">
            <h3 className="font-headline text-2xl md:text-4xl font-bold text-on-surface mb-3 md:mb-6">Deepen Your Journey</h3>
            <p className="text-sm md:text-lg text-on-surface-variant mb-8 px-2 max-w-xl mx-auto">
              Unlock the complete tapestry of your life, including karmic debts, year cycles, and precise compatibility charts.
            </p>
            <button className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-primary to-primary-container rounded-full text-on-primary font-body font-bold text-sm md:text-base tracking-wide shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-all mx-auto">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>picture_as_pdf</span>
              Download Full 40-Page PDF Reading
            </button>
          </div>
        </section>

        {/* Decorative Spacer */}
        <div className="py-12 md:py-24 flex justify-center">
          <div className="w-12 h-[1px] bg-outline-variant/30"></div>
          <div className="mx-4 text-primary opacity-30">
            <span className="material-symbols-outlined text-sm">filter_vintage</span>
          </div>
          <div className="w-12 h-[1px] bg-outline-variant/30"></div>
        </div>
      </div>
      {children}
    </div>
  );
};

export default Results;
