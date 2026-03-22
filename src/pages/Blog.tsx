import * as React from 'react';

interface BlogProps {
  children?: React.ReactNode;
  className?: string;
}

const BLOG_POSTS = [
  {
    category: 'Rituals',
    readTime: '5 min read',
    title: 'Vibrational Alignment: Saffron and Sunlight',
    excerpt: 'How the color of renunciation affects your solar plexus chakra and career prosperity...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADHCwcGmzQZ-GoQGsqSd0oaYKJepAAHz0DKshiI5EpxFUGWT_DXIgpi-HRoeMBBjk7kIE9qwKWD2Py45SjXudinvu50k45zzLbMr7UPCgx6gFiLAiueVkdo4A_hTFzdImylVNIWAbGPDXgEv9NX7ziEB4wcJX5lMCVoSBWzWGosEZHI6z-50fdwJ0Hu060kloFPXHqMw943Gp-695TPSxuJVItPxPAEIU6ykaYdpNJE1ufHlbg-Zf1kz0gF8weaWP4kxP7FeCjusSf'
  },
  {
    category: 'Numerology',
    readTime: '12 min read',
    title: 'The Architecture of Infinity: 108 in Temples',
    excerpt: 'Why Indian architecture obsessively returns to this specific celestial constant...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCC10BIP-6dfcwRIA5a6VExO_iWsm3efAEu3j1JjVyDeK2FJN-TdqiUCY_l6cOO_2MikWKNRASBw8-8gKVzRkxzwdCAtcrdfEEZ8utRwjcnAjbjHi68J3y1jg3XCjarVfFq_Xvezwyk5ugNypOtsDW80tyEnVkU4zbOfYbtqZpgJdX0QtepU6494dhDzXa6ynGItCAUktyEpv2WLxa26-cysid0GbFq2BFqPaRtO4sOFS-IROotAEGg_786tPCxPX0xosPAGyLwHyP'
  },
  {
    category: 'Mindfulness',
    readTime: '8 min read',
    title: 'Breath Cycles and Personal Life Path Numbers',
    excerpt: 'Syncing your pranayama practice with your current numerological personal year...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo_6DGFYcTG-CZfPwddnyozpNWVe2Jpmf9LHXAP2EBIkbR6OM0FCVqqed_aHix-EhZjwMEJ8AdeguYc1zy5F5W3sGSjQoUiMFpsdwyxiWoHkJgJu4fGyxThk4h5IhkB6qQK_bwBf-Fb1zSysZ-uJR2TIZiOmWOn-hjSo2LCB7kzfaMHpVZbL3AdUa3yIJOLoIzK5Ya61HnbY9k5I4Frd33PYA_XzAzz11yx1nWZlk-aqndf_Z-67uS4teSESgeoBWxq9btHR-GV8_-'
  }
];

export const Blog = ({
  children,
  className = '',
  ...props
}: BlogProps) => {
  return (
    <div className={`relative min-h-screen pb-32 ${className}`} {...props}>
      <main className="pt-24 md:pt-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-10 text-center relative overflow-hidden py-8 md:text-left md:max-w-2xl">
          <div className="absolute inset-0 jali-pattern pointer-events-none opacity-20"></div>
          <p className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-2">Sacred Chronicles</p>
          <h2 className="font-headline text-4xl md:text-7xl font-bold tracking-tighter text-on-surface leading-tight italic">Cosmic Insights Archive</h2>
          <div className="w-12 h-0.5 bg-primary-container mx-auto md:mx-0 mt-4"></div>
        </section>

        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Left Column: Posts */}
          <div className="md:col-span-8">
            {/* Featured Post: Glassmorphism Editorial Card */}
            <article className="mb-12 relative group">
              <div className="relative h-[420px] md:h-[600px] rounded-xl overflow-hidden shadow-sm">
                <img alt="The Sacred Geometry of Number 7" className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDjSbjgaAlfm7uPW5npPjiA8cPGpXegftxTcy0JdUFKOadNBXx-QVLiFInPY-YytY1dQrrDvbveoPMYdsnjjUe8jyzytMFmGklzOG0wCnVQWu5ktLbdic5k4X2fcm5tIPb29aUHb96hQRdGtmvSZooPm6jUTpB71sMNHc9bq4N0SSDL4liUFqkWSffZbT-sahIyi_FY-F2BMfjNnkF6AdA-Yjv3dAst3bFLiXPs5YyzWhguKEQxMeui5HUBv4_oPS1ob9Fko2LzECO" />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                  <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">Featured Wisdom</span>
                  <h3 className="font-headline text-3xl md:text-5xl text-white font-bold leading-tight mb-3">The Sacred Geometry of Number 7</h3>
                  <p className="text-white/80 text-sm md:text-lg line-clamp-2 mb-6 font-light">Explore the mathematical harmony that bridges the earthly realm and the divine consciousness through the vibration of seven.</p>
                  <button className="bg-gradient-to-r from-primary to-primary-container text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 active:scale-95 transition-transform shadow-lg shadow-black/20">
                    Read Manuscript
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Recent Posts List */}
            <section className="space-y-8">
              <div className="flex justify-between items-end mb-8">
                <h4 className="font-headline text-2xl md:text-4xl font-bold text-tertiary">Recent Scrolls</h4>
                <span className="font-label text-[10px] font-bold uppercase tracking-widest text-outline cursor-pointer hover:underline">View All</span>
              </div>
              
              <div className="grid gap-8">
                {BLOG_POSTS.map((post, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="flex-shrink-0 w-24 h-24 md:w-40 md:h-40 rounded-xl overflow-hidden bg-surface-container shadow-sm">
                      <img alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={post.image} />
                    </div>
                    <div className="flex-1 border-b border-outline-variant/20 pb-6 md:pb-8">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] md:text-xs font-bold uppercase text-primary tracking-widest">{post.category}</span>
                        <span className="text-outline text-[10px] md:text-xs font-medium">• {post.readTime}</span>
                      </div>
                      <h5 className="font-headline text-lg md:text-2xl font-bold text-on-surface leading-snug mb-2 group-hover:text-tertiary transition-colors">{post.title}</h5>
                      <p className="text-sm md:text-base text-on-surface-variant line-clamp-2 font-body font-light opacity-80">{post.excerpt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Sidebar (Mobile Footer Section on Stitch) */}
          <div className="md:col-span-4 space-y-8">
            {/* Subscription Card */}
            <section className="bg-surface-container rounded-2xl p-8 relative overflow-hidden shadow-sm border border-outline-variant/10">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>calculate</span>
              </div>
              <div className="relative z-10">
                <h4 className="font-headline text-2xl font-bold text-primary mb-3">Numerical Forecast</h4>
                <p className="text-sm text-on-surface-variant mb-8 leading-relaxed font-light">Join 50,000+ seekers receiving weekly cosmic alignment guides based on Vedic mathematics.</p>
                <form className="space-y-6">
                  <div className="relative">
                    <label className="block font-label text-[10px] uppercase font-bold text-outline mb-1.5 ml-1">Birth Date</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant/50 focus:ring-0 focus:border-tertiary transition-colors text-on-surface placeholder:text-outline/30 pb-2 text-sm" placeholder="DD / MM / YYYY" type="text" />
                  </div>
                  <div className="relative">
                    <label className="block font-label text-[10px] uppercase font-bold text-outline mb-1.5 ml-1">Email Essence</label>
                    <input className="w-full bg-transparent border-0 border-b border-outline-variant/50 focus:ring-0 focus:border-tertiary transition-colors text-on-surface placeholder:text-outline/30 pb-2 text-sm" placeholder="shakti@cosmic.com" type="email" />
                  </div>
                  <button type="button" className="w-full mt-4 bg-gradient-to-r from-primary to-primary-container text-white py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-primary/20 active:scale-[0.98] transition-all">
                    Invoke Wisdom
                  </button>
                </form>
              </div>
            </section>

            {/* Popular Topics (Additional for Desktop) */}
            <section className="hidden md:block p-8 bg-surface-container-low rounded-2xl border border-outline-variant/5">
              <h4 className="font-headline text-xl font-bold text-on-surface mb-6">Celestial Categories</h4>
              <div className="flex flex-wrap gap-2">
                {['Dharma/Karma', 'Planet Shifts', 'Name Power', 'Rituals', 'Vastu'].map(tag => (
                  <span key={tag} className="px-4 py-2 bg-surface-container-lowest text-[10px] font-bold uppercase tracking-widest rounded-full border border-outline-variant/20 hover:border-primary/40 cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {children}
    </div>
  );
};

export default Blog;
