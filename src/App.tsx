import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { HowItWorks } from './components/HowItWorks';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { MobileNav } from './components/MobileNav';

// Page components
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { Services } from './pages/Services';
import { Academy } from './pages/Academy';
import { Results } from './pages/Results';

const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen pb-24 md:pb-0">
        <div className="absolute inset-0 jali-pattern pointer-events-none opacity-40"></div>
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
    </>
  );
};

const HomePage = () => {
  return (
    <>
      <Hero />
      <ServicesBento />
      <HowItWorks />
      <CTASection />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="blog" element={<Blog />} />
            <Route path="contact" element={<Contact />} />
            <Route path="services" element={<Services />} />
            <Route path="academy" element={<Academy />} />
            <Route path="results" element={<Results />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
