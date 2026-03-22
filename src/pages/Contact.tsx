import React from 'react';

interface ContactProps {
  children?: React.ReactNode;
  className?: string;
}

const CHANNELS = [
  {
    title: 'Spiritual Concierge',
    desc: 'For personal reading inquiries and Vedic guidance.',
    email: 'shakti@numeraveda.com',
    icon: 'temple_hindu',
    color: 'secondary'
  },
  {
    title: 'Academy Admissions',
    desc: 'Begin your journey as a certified numerologist.',
    email: 'guru@numeraveda.com',
    icon: 'school',
    color: 'tertiary'
  },
  {
    title: 'Collaborations',
    desc: 'Partnerships with retreats, apps, and brands.',
    email: 'align@numeraveda.com',
    icon: 'handshake',
    color: 'primary'
  }
];

export const Contact: React.FC<ContactProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`relative min-h-screen pb-32 ${className}`} {...props}>
      {/* Background Decor */}
      <div className="fixed inset-0 jali-pattern pointer-events-none opacity-20 z-0"></div>

      <main className="pt-24 md:pt-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Hero & Channels */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-12">
            {/* Hero Section */}
            <section className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[1px] w-8 bg-primary"></div>
                <span className="font-label text-primary text-[10px] uppercase tracking-[0.2em] font-bold">Seek Guidance</span>
              </div>
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-on-surface leading-tight tracking-tight mb-6">Connect with the Cosmos</h2>
              <p className="text-on-surface-variant font-body text-lg leading-relaxed opacity-80 font-light">
                Align your earthly journey with celestial vibrations. Our seers are ready to interpret your cosmic signature.
              </p>
            </section>

            {/* Contact Directory */}
            <section className="space-y-6">
              <h3 className="font-headline text-2xl font-bold text-on-surface px-2">Divine Channels</h3>
              <div className="grid md:grid-cols-3 xl:grid-cols-1 gap-4">
                {CHANNELS.map((channel, i) => (
                  <div key={i} className="bg-surface-container-low p-6 rounded-2xl flex items-start gap-5 border border-outline-variant/10 hover:border-primary/20 transition-colors group">
                    <div className={`bg-${channel.color}-container/20 p-4 rounded-2xl text-${channel.color} group-hover:scale-110 transition-transform`}>
                      <span className="material-symbols-outlined">{channel.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-body font-bold text-on-surface mb-1">{channel.title}</h4>
                      <p className="text-sm text-on-surface-variant mb-3 font-light leading-snug">{channel.desc}</p>
                      <a className="text-xs font-label font-bold text-primary uppercase tracking-wider hover:underline" href={`mailto:${channel.email}`}>{channel.email}</a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-12 xl:col-span-7">
            <section className="bg-surface-container-lowest rounded-3xl p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(29,27,23,0.08)] border-t-[6px] border-primary-container relative">
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-10">Send a Sacred Inquiry</h3>
              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="group">
                    <label className="block font-label text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2" htmlFor="name">Full Name</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-tertiary focus:ring-0 transition-all font-body text-on-surface px-0 pb-3 placeholder:text-outline-variant/40 text-lg" id="name" placeholder="Arjun Sharma" type="text" />
                  </div>
                  <div className="group">
                    <label className="block font-label text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2" htmlFor="email">Soul's Address (Email)</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-tertiary focus:ring-0 transition-all font-body text-on-surface px-0 pb-3 placeholder:text-outline-variant/40 text-lg" id="email" placeholder="arjun@cosmos.com" type="email" />
                  </div>
                </div>
                <div className="group">
                  <label className="block font-label text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2" htmlFor="message">Your Cosmic Inquiry</label>
                  <textarea className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-tertiary focus:ring-0 transition-all font-body text-on-surface px-0 pb-3 placeholder:text-outline-variant/40 resize-none text-lg" id="message" placeholder="Tell us about your journey..." rows={4}></textarea>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></div>
                      <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse delay-75"></div>
                      <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse delay-150"></div>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-60">Ready for Transmission</span>
                  </div>
                  
                  <button className="px-12 py-5 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label font-bold uppercase tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all text-sm block w-full md:w-auto" type="submit">
                    Send Vibrations
                  </button>
                </div>
              </form>
            </section>

            {/* Signature Quote Footer Section */}
            <div className="mt-20 text-center px-4 mb-8 max-w-2xl mx-auto">
              <span className="material-symbols-outlined text-tertiary opacity-40 text-5xl mb-6 block">auto_awesome</span>
              <p className="font-headline italic text-tertiary text-2xl leading-relaxed">
                "Numbers are the musical notes with which the Universe composes its grand symphony."
              </p>
            </div>
          </div>
        </div>
      </main>

      {children}
    </div>
  );
};

export default Contact;
