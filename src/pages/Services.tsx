import * as React from 'react';

interface ServicesProps {
  children?: React.ReactNode;
  className?: string;
}

export const Services = ({
  children,
  className = '',
  ...props
}: ServicesProps) => {
  return (
    <div className={`relative min-h-screen pb-32 ${className}`} {...props}>
      {/* Background Decor */}
      <div className="fixed inset-0 jali-pattern pointer-events-none opacity-15 md:opacity-30"></div>
      
      <main className="pt-24 md:pt-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12 text-center md:text-left md:max-w-2xl">
          <h2 className="font-headline text-4xl md:text-7xl font-bold text-primary mb-4 tracking-tight">Sacred Services</h2>
          <p className="text-on-surface-variant font-medium leading-relaxed max-w-xs md:max-w-none mx-auto md:mx-0">
            Discover the mathematical blueprint of your soul through Vedic wisdom.
          </p>
        </section>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Service Card 1: Life Path Deep Dive */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-primary to-primary-container rounded-xl blur opacity-10"></div>
            <div className="relative bg-surface-container-lowest rounded-xl p-6 shadow-sm border-t-4 border-primary-container h-full flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
                </div>
                <span className="font-headline text-2xl font-bold text-tertiary">₹4,999</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Life Path Deep Dive</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed flex-grow">
                A comprehensive 90-minute analysis of your core destiny, hidden strengths, and the spiritual challenges of your current cycle.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[10px] font-bold uppercase tracking-widest text-outline">90 MINS • LIVE</span>
                <button className="bg-gradient-to-tr from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full font-medium text-sm shadow-md active:scale-95 transition-transform">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Service Card 2: Karmic Bond Analysis */}
          <div className="relative md:transform md:translate-y-4">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm overflow-hidden border-t-4 border-tertiary h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-tertiary/5 rounded-full"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="bg-tertiary/10 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </div>
                <span className="font-headline text-2xl font-bold text-primary">₹3,499</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Karmic Bond Analysis</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed flex-grow">
                Unveil the energetic threads connecting you to others. Perfect for soulmate discovery and healing ancestral lineages.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[10px] font-bold uppercase tracking-widest text-outline">60 MINS • REPORT</span>
                <button className="bg-gradient-to-tr from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full font-medium text-sm shadow-md active:scale-95 transition-transform">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Service Card 3: Abundance Blueprint */}
          <div className="relative">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border-t-4 border-secondary-container h-full flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-secondary-container/20 p-3 rounded-lg">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                </div>
                <span className="font-headline text-2xl font-bold text-tertiary">₹5,999</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Abundance Blueprint</h3>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed flex-grow">
                Align your business and financial life with cosmic prosperity. Includes auspicious dates for wealth creation.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-[10px] font-bold uppercase tracking-widest text-outline">WEALTH ALIGN</span>
                <button className="bg-gradient-to-tr from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full font-medium text-sm shadow-md active:scale-95 transition-transform">
                  Book Now
                </button>
              </div>
            </div>
          </div>

          {/* Service Card 4: Vibrational Name Correction */}
          <div className="relative md:transform md:-translate-y-4 lg:col-span-2">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border-t-4 border-primary h-full flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 rounded-lg overflow-hidden h-40 md:h-full">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1-scGWgdEERmGfC67Y4ViWET-1-FLgR9y3M1nsR53C2wgJaj43u4epNv_BPG1ZFmKxepysq2Iqt6VxukeleURW483r2gpomR1Bo_0Ls7hU4-2_T8SeKf99QO0nizMcFcoBAbTjNCQ1gODNLlCRCuKG-GpBEx3xtktWztPvxl8TKR3D-BFMzBtXgEshD-fgvNat_aMAghH7-JD0uHMhikNgI_MKWcVsecgTsEGISnd17w3hh6N5lMoelxX4_NQ3pzpMcFo7iypSMWX" alt="Signature correction" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>edit_note</span>
                  </div>
                  <span className="font-headline text-2xl font-bold text-tertiary">₹2,999</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Vibrational Name Correction</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed flex-grow">
                  Optimize your name's frequency to harmonize with your birth numbers for professional success.
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-outline">GUIDED TRANSFORMATION</span>
                  <button className="bg-gradient-to-tr from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full font-medium text-sm shadow-md active:scale-95 transition-transform">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Rituals CTA Card */}
          <div className="p-8 rounded-2xl bg-tertiary/5 border border-tertiary/10 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl">grid_goldenratio</span>
            </div>
            <h4 className="font-headline text-xl font-bold text-tertiary mb-2">Custom Rituals</h4>
            <p className="text-sm text-on-surface-variant mb-4">Seeking something more specific? We curate personalized Vedic rituals based on your unique birth chart.</p>
            <a className="text-primary font-bold text-sm inline-flex items-center gap-2 hover:translate-x-1 transition-transform" href="#">
              Enquire for Rituals <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
        </div>
      </main>

      {children}
    </div>
  );
};

export default Services;
