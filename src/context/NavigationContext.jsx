import React, { createContext, useContext, useState, useEffect } from 'react';
import { initAnalytics, trackPageView } from '../utils/analytics';

const NavigationContext = createContext({
  currentPage: 'home',
  selectedCaseStudy: 'tutoz',
  navigate: () => {},
  openCaseStudy: () => {},
  closeCaseStudy: () => {},
  mobileMenuOpen: false,
  setMobileMenuOpen: () => {},
});

const BASE_URL = 'https://aljokjportfolio.vercel.app';

const PAGE_META = {
  home: {
    title: 'Aljo K J — Product Designer | AI, SaaS & Design Systems',
    description: 'Aljo K J turns complex digital workflows into intuitive experiences across AI products, SaaS platforms, and scalable design systems.',
    path: '/',
  },
  works: {
    title: 'Work & Case Studies | Aljo K J — Product Designer',
    description: 'Explore product design case studies by Aljo K J across AI commerce (Columsprout AI), EdTech (Tutoz), mobile UX audit (One Question), institutional web (CEK), and B2B engineering (MK SKAB).',
    path: '/works',
  },
  'case-study': {
    title: 'Interactive Case Study | Aljo K J — Product Designer',
    description: 'Detailed product design case study covering user research, information architecture, UI design, and outcomes.',
    path: '/works',
  },
  about: {
    title: 'About | Aljo K J — Product Designer',
    description: 'A little about Aljo K J — Product Designer with a background in Computer Science Engineering designing across AI products, SaaS, mobile apps, and scalable systems.',
    path: '/about',
  },
  contact: {
    title: 'Contact | Aljo K J — Product Designer',
    description: 'Connect with Aljo K J via email or view résumé for product design and UI/UX roles and collaborations.',
    path: '/contact',
  },
};

const CASE_STUDY_META = {
  columsprout: {
    title: 'Columsprout AI Case Study | Aljo K J — Product Designer',
    description: '0-to-1 AI commerce SaaS platform: Session Summary intelligence, Appearance & Preferences configuration, and storefront assistant UX case study by Aljo K J.',
  },
  tutoz: {
    title: 'Tutoz AI Learning App Case Study | Aljo K J — Product Designer',
    description: 'AI-powered STEM learning mobile app designed in collaboration with IIT Palakkad.',
  },
  ceknpy: {
    title: 'CEK Institutional Portal Case Study | Aljo K J — Product Designer',
    description: 'End-to-end UX redesign, verified Information Architecture, user journeys, and WCAG 2.2 AA frontend build for College of Engineering Karunagappally.',
  },
  mkskab: {
    title: 'MK SKAB General Constructions Case Study | Aljo K J — Product Designer',
    description: 'B2B corporate web presence, verified Information Architecture, user journeys, and heavy machinery fleet catalog UX case study by Aljo K J.',
  },
  onequestion: {
    title: 'One Question UX Audit & Redesign Case Study | Aljo K J — Product Designer',
    description: '10-issue heuristic UX audit, information architecture redesign, and 43-frame Figma prototype for the One Question daily self-reflection app.',
  },
};

function updateMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

export function NavigationProvider({ children }) {
  const parseInitialState = () => {
    const rawPath =
      typeof window !== 'undefined'
        ? window.location.pathname
        : globalThis.__SSR_PATH__ || '/';
    const rawHash =
      typeof window !== 'undefined' ? window.location.hash : '';
    const path = rawPath.toLowerCase().replace(/\/$/, '');
    const hash = rawHash.toLowerCase().replace(/^#/, '');

    if (hash.startsWith('case-study-')) {
      const id = hash.replace('case-study-', '');
      return { page: 'case-study', caseStudy: id || 'tutoz' };
    }
    if (path.startsWith('/case-study')) {
      const parts = path.split('/');
      const id = parts[2] || 'tutoz';
      return { page: 'case-study', caseStudy: id };
    }

    if (path === '/works' || path === '/case-studies' || hash === 'works' || hash === 'case-studies' || hash === 'process') {
      return { page: 'works', caseStudy: 'tutoz' };
    }
    if (path === '/about' || hash === 'about' || hash === 'journey') {
      return { page: 'about', caseStudy: 'tutoz' };
    }
    if (path === '/contact' || hash === 'contact') {
      return { page: 'contact', caseStudy: 'tutoz' };
    }

    return { page: 'home', caseStudy: 'tutoz' };
  };

  const initial = parseInitialState();
  const [currentPage, setCurrentPage] = useState(initial.page);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(initial.caseStudy);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Keep page title, meta description, canonical URL, and Open Graph tags synchronized
  useEffect(() => {
    const baseMeta = PAGE_META[currentPage] || PAGE_META.home;
    const caseMeta = currentPage === 'case-study' ? CASE_STUDY_META[selectedCaseStudy] : null;
    const title = caseMeta?.title || baseMeta.title;
    const description = caseMeta?.description || baseMeta.description;
    const canonicalPath =
      currentPage === 'case-study'
        ? `/case-study/${selectedCaseStudy || 'tutoz'}`
        : baseMeta.path;
    const fullUrl = `${BASE_URL}${canonicalPath}`;

    document.title = title;
    updateMetaTag('meta[name="title"]', 'content', title);
    updateMetaTag('meta[name="description"]', 'content', description);
    updateMetaTag('link[rel="canonical"]', 'href', fullUrl);
    updateMetaTag('meta[property="og:title"]', 'content', title);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:url"]', 'content', fullUrl);
    updateMetaTag('meta[name="twitter:title"]', 'content', title);
    updateMetaTag('meta[name="twitter:description"]', 'content', description);
    updateMetaTag('meta[name="twitter:url"]', 'content', fullUrl);

    initAnalytics();
    trackPageView(currentPage, selectedCaseStudy);
  }, [currentPage, selectedCaseStudy]);

  const openCaseStudy = (projectId = 'tutoz') => {
    setSelectedCaseStudy(projectId);
    setCurrentPage('case-study');
    setMobileMenuOpen(false);

    window.history.pushState(
      { page: 'case-study', projectId }, 
      '', 
      `/case-study/${projectId}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCaseStudy = () => {
    setCurrentPage('works');
    setMobileMenuOpen(false);
    window.history.pushState({ page: 'works' }, '', '/works');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (page, options = {}) => {
    const { targetId = null, replace = false } = options;
    const validPages = ['home', 'works', 'case-study', 'about', 'contact'];
    const targetPage = validPages.includes(page) ? page : 'home';

    setCurrentPage(targetPage);
    setMobileMenuOpen(false);

    let path = targetPage === 'home' ? '/' : `/${targetPage}`;
    if (targetPage === 'case-study') {
      path = `/case-study/${selectedCaseStudy || 'tutoz'}`;
    }

    const fullUrl = targetId ? `${path}#${targetId}` : path;

    if (replace) {
      window.history.replaceState({ page: targetPage }, '', fullUrl);
    } else {
      window.history.pushState({ page: targetPage }, '', fullUrl);
    }

    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Listen to browser Back / Forward buttons & Hash changes
  useEffect(() => {
    const handleUrlChange = () => {
      const state = parseInitialState();
      setCurrentPage(state.page);
      if (state.caseStudy) setSelectedCaseStudy(state.caseStudy);
      setMobileMenuOpen(false);

      const hash = window.location.hash.replace(/^#/, '');
      if (hash && !hash.startsWith('case-study-')) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  return (
    <NavigationContext.Provider 
      value={{ 
        currentPage, 
        selectedCaseStudy, 
        openCaseStudy, 
        closeCaseStudy, 
        navigate, 
        mobileMenuOpen, 
        setMobileMenuOpen 
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export const useNavigation = () => useContext(NavigationContext);
