import React, { Suspense, lazy } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingScrollToTop from './components/FloatingScrollToTop';
import HomePage from './pages/HomePage';

const WorksPage = lazy(() => import('./pages/WorksPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="w-6 h-6 rounded-full border-2 border-zinc-200 border-t-zinc-950 animate-spin" />
    </div>
  );
}

function PageContent() {
  const { currentPage, mobileMenuOpen } = useNavigation();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={`flex-1 focus:outline-none transition-[filter,opacity] duration-300 ease-out ${
        mobileMenuOpen
          ? 'filter blur-[8px] opacity-65 md:filter-none md:opacity-100'
          : ''
      }`}
    >
      <Suspense fallback={<PageFallback />}>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'works' && <WorksPage />}
        {currentPage === 'case-study' && <CaseStudyPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
      </Suspense>
    </main>
  );
}

function PageFooter() {
  const { mobileMenuOpen } = useNavigation();

  return (
    <div
      className={`transition-[filter,opacity] duration-300 ease-out ${
        mobileMenuOpen
          ? 'filter blur-[8px] opacity-65 md:filter-none md:opacity-100'
          : ''
      }`}
    >
      <Footer />
    </div>
  );
}

function MainApp() {
  const { mobileMenuOpen, setMobileMenuOpen } = useNavigation();

  return (
    <div className="min-h-screen w-full bg-white text-zinc-900 selection:bg-zinc-950 selection:text-white flex flex-col font-sans relative">
      {/* WCAG 2.2 Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-950 focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Universal Navbar across all pages (z-50) */}
      <Navbar />

      {/* Full-screen backdrop overlay: covers entire screen below the header (z-40) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-md md:hidden transition-opacity duration-200 cursor-pointer"
          onClick={() => setMobileMenuOpen(false)}
          onTouchMove={(e) => e.preventDefault()}
          aria-hidden="true"
        />
      )}

      {/* Dynamic Page Router */}
      <PageContent />

      {/* Universal Footer */}
      <PageFooter />

      {/* Floating Return To Top CTA */}
      <FloatingScrollToTop />

      {/* Vercel Web Analytics & Speed Insights */}
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <MainApp />
    </NavigationProvider>
  );
}
