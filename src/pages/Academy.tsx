import * as React from 'react';

interface AcademyProps {
  children?: React.ReactNode;
  className?: string;
}

export const Academy: React.FC<AcademyProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div className={`relative min-h-screen pb-32 ${className}`} {...props}>
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 jali-pattern pointer-events-none -z-10 opacity-15 md:opacity-40"></div>
      
      {/* Hero Section */}
      <section className="relative px-6 pt-24 md:pt-32 pb-8 md:pb-20 overflow-hidden text-center md:text-left">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-md mx-auto md:mx-0">
            <span className="font-label text-secondary text-[10px] md:text-sm uppercase tracking-[0.2em] font-semibold mb-2 block">The Academy</span>
            <h1 className="font-headline text-5xl md:text-8xl font-bold text-on-surface leading-[1.1] tracking-tighter mb-4 italic">Wisdom Training Ground</h1>
            <p className="font-body text-on-surface-variant text-sm md:text-lg leading-relaxed max-w-[90%] md:max-w-none mx-auto md:mx-0">
              Master the ancient science of numbers through our curated path of spiritual enlightenment and mathematical precision.
            </p>
          </div>
          <div className="hidden md:block relative">
            <div className="relative w-80 h-96 mx-auto">
              <div className="absolute -top-4 -left-4 w-full h-full border border-secondary-container/30 rounded-lg transform -rotate-6"></div>
              <img className="w-full h-full object-cover rounded-lg shadow-2xl relative z-10 grayscale-[0.5] contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdxrITZw-yy7-TIPmPz1fTdiBFu3sWsmM-gOUbQ9h2PNn22jFp53JH66wXQNnM3GmEFC0UiVd6gnqFxVrukm4WWQuLGauiXnl4OUi7iWEWOEkvJb4pjnDFZs5w-iAhzLHEJvCfFOmGp-IC9VJUedCktVpNtgQyH4CQjgzIoROa-8zMLnPCnbifuSAQ8j4r8O3QHoywr6pEP4Pvl1DOKwnJU_M_NDuzvs2_hXAyWuAltes2Lj8QBWPmjufU-grWt-WwV-xT9qCTJmQv" alt="Sacred geometry" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-container/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto">
        {/* Featured Course: Bento Style (Mobile Focus) */}
        <section className="px-6 mb-12">
          <div className="relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-lg border-t-[3px] border-primary-container group">
            <div className="relative h-48 md:h-80 w-full overflow-hidden">
              <img alt="Vedic Masterclass" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzpvYzPKD5X3cHSQCLZzesioM9EeH0z1DuZOXHjXXxbCVbl6IZt_J83WOUfu1wrnIoAagG1n9LKd15FKyxkshHShr6buIeYtCy3kgkFAi0kIEOfISaI4Z30emjtx5rVk-R4BVa-tsr105wmMUaSCtWkGvTN3q2XTrGx2hnKTYkrUEIdg8CzHZNhWjTsOL85JeGqzuE0jC822DBN4OjAdySD2qELZ7d84l9QPNYeU0fn_1WjTOdfaiERhsAJERfiqkzdNxfpTKmzVG_" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
              <div className="absolute top-4 left-4 bg-tertiary/90 text-on-tertiary px-3 py-1 rounded-full font-label text-[10px] font-bold tracking-widest uppercase backdrop-blur-sm">
                Best Seller
              </div>
            </div>
            <div className="p-6 md:p-10 flex flex-col md:flex-row gap-6 md:gap-12 items-start md:items-center">
              <div className="flex-1">
                <h3 className="font-headline text-2xl md:text-4xl font-bold text-primary mb-2">The Vedic Masterclass: Chaldean Mastery</h3>
                <p className="font-body text-sm md:text-lg text-on-surface-variant mb-6 leading-relaxed">
                  A deep dive into the Chaldean system, mapping cosmic vibrations to your daily path.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star_rate</span>
                    <span className="font-label text-xs font-bold text-on-surface">4.9 (1.2k Students)</span>
                  </div>
                </div>
              </div>
              <button className="w-full md:w-auto bg-gradient-to-tr from-primary to-primary-container text-on-primary font-label text-xs md:text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all">
                Enroll Now • $299
              </button>
            </div>
          </div>
        </section>

        {/* Sacred Path Courses: Horizontal Scroll on Mobile */}
        <section className="mb-12">
          <div className="px-6 mb-6 flex items-end justify-between">
            <div>
              <h4 className="font-headline text-2xl md:text-4xl font-bold text-on-surface">Sacred Path Courses</h4>
              <div className="h-0.5 w-12 bg-secondary-container mt-1"></div>
            </div>
            <span className="font-label text-[10px] font-bold text-tertiary uppercase tracking-widest cursor-pointer hover:underline">View All</span>
          </div>
          
          <div className="flex md:grid md:grid-cols-3 overflow-x-auto gap-4 px-6 no-scrollbar pb-4">
            {/* Course Card 1 */}
            <div className="flex-none md:flex-auto w-64 md:w-full bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 group hover:border-primary/30 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">psychology</span>
              </div>
              <h5 className="font-headline text-lg font-bold text-on-surface mb-2">Core Foundations</h5>
              <p className="font-body text-xs text-on-surface-variant mb-4 line-clamp-2">Learn the basics of Pythagorean and Indian Numerology.</p>
              <div className="flex items-center gap-3">
                <span className="font-label text-[10px] font-bold bg-surface-container-highest px-2 py-1 rounded">12 Lessons</span>
                <span className="font-label text-[10px] font-bold text-secondary">Beginner</span>
              </div>
            </div>
            {/* Course Card 2 */}
            <div className="flex-none md:flex-auto w-64 md:w-full bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 group hover:border-tertiary/30 transition-colors">
              <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center mb-4 text-tertiary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">menu_book</span>
              </div>
              <h5 className="font-headline text-lg font-bold text-on-surface mb-1">Advanced Analysis</h5>
              <p className="font-body text-xs text-on-surface-variant mb-4 line-clamp-2">Predictive modeling using Name and Destiny numbers.</p>
              <div className="flex items-center gap-3">
                <span className="font-label text-[10px] font-bold bg-surface-container-highest px-2 py-1 rounded">24 Lessons</span>
                <span className="font-label text-[10px] font-bold text-secondary">Expert</span>
              </div>
            </div>
            {/* Course Card 3 */}
            <div className="flex-none md:flex-auto w-64 md:w-full bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 group hover:border-secondary/30 transition-colors">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 text-secondary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <h5 className="font-headline text-lg font-bold text-on-surface mb-1">The Mystical 9</h5>
              <p className="font-body text-xs text-on-surface-variant mb-4 line-clamp-2">Understanding the governing planetary energies.</p>
              <div className="flex items-center gap-3">
                <span className="font-label text-[10px] font-bold bg-surface-container-highest px-2 py-1 rounded">8 Lessons</span>
                <span className="font-label text-[10px] font-bold text-secondary">General</span>
              </div>
            </div>
          </div>
        </section>

        {/* The Training Experience (Dark Section) */}
        <section className="px-6 mb-8 md:mb-16">
          <div className="bg-inverse-surface rounded-[2rem] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="font-headline text-2xl md:text-5xl font-bold text-inverse-on-surface mb-6">The Training Experience</h4>
                <p className="text-stone-400 text-sm md:text-lg mb-8 md:mb-0">Modern digital learning meets ancient oral tradition through our proprietary platform.</p>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full border border-primary-container/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container text-sm">auto_stories</span>
                  </div>
                  <div>
                    <h6 className="font-headline text-lg text-inverse-on-surface leading-none mb-1">Guided Meditations</h6>
                    <p className="font-body text-xs md:text-sm text-stone-400">Audio-visual journeys to align your vibration before study.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full border border-primary-container/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container text-sm">forum</span>
                  </div>
                  <div>
                    <h6 className="font-headline text-lg text-inverse-on-surface leading-none mb-1">Live Satsangs</h6>
                    <p className="font-body text-xs md:text-sm text-stone-400">Weekly Q&A sessions with Vedic masters.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-none w-8 h-8 rounded-full border border-primary-container/30 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container text-sm">verified</span>
                  </div>
                  <div>
                    <h6 className="font-headline text-lg text-inverse-on-surface leading-none mb-1">Soul-Signed Certificate</h6>
                    <p className="font-body text-xs md:text-sm text-stone-400">Blockchain verified credentials of your wisdom.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {children}
    </div>
  );
};

export default Academy;
