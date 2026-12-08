import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { ArrowLeft, Sun } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SmoothScroll } from './components/SmoothScroll';
import { BackToTop } from './components/BackToTop';
import { MobileBottomNav } from './components/MobileBottomNav';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { QuoteDrawer } from './components/QuoteDrawer';
import { QuoteProvider } from './context/QuoteContext';
import { Home } from './pages/Home';

const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));

const PageLoader: React.FC = () => (
  <div
    style={{
      minHeight: '50vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--slate-600)',
      fontWeight: 600,
    }}
  >
    Loading...
  </div>
);

const NotFound: React.FC = () => (
  <div
    className="section-padding container"
    style={{
      textAlign: 'center',
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.15rem',
    }}
  >
    <div
      style={{
        width: 64,
        height: 64,
        borderRadius: '50%',
        backgroundColor: 'var(--orange-50)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--orange-500)',
      }}
    >
      <Sun size={32} />
    </div>
    <h1 style={{ fontSize: '2.2rem', margin: 0 }}>Page Not Found</h1>
    <p style={{ color: 'var(--slate-600)', maxWidth: 440, margin: 0 }}>
      The page you are looking for doesn&apos;t exist. Explore our solar solutions or return home.
    </p>
    <Link to="/" className="btn btn-primary btn-lg">
      <ArrowLeft size={16} />
      <span>Back to Home</span>
    </Link>
  </div>
);

export const App: React.FC = () => {
  return (
    <QuoteProvider>
      <div className="app-layout">
        <SmoothScroll />
        <Navbar />
        <main>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <QuoteDrawer />
        <WhatsAppWidget />
        <BackToTop />
        <MobileBottomNav />
      </div>
    </QuoteProvider>
  );
};

export default App;
