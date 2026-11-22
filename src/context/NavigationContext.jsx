import React, { createContext, useContext, useState, useEffect } from 'react';

const NavigationContext = createContext({
  currentPage: 'home',
  selectedCaseStudy: 'tutoz',
  navigate: () => {},
  openCaseStudy: () => {},
  closeCaseStudy: () => {},
  mobileMenuOpen: false,
  setMobileMenuOpen: () => {},
});

const PAGE_TITLES = {
  home: 'Aljo K J - UI/UX Product Designer',
  works: 'Case Studies & Works | Aljo K J - UI/UX Product Designer',
  'case-study': 'Interactive Case Study | Aljo K J - UI/UX Product Designer',
  about: 'About Me & Journey | Aljo K J - UI/UX Product Designer',
  contact: 'Contact & Discovery Call | Aljo K J - UI/UX Product Designer',
};

export function NavigationProvider({ children }) {
  const parseInitialState = () => {
    if (typeof window === 'undefined') return { page: 'home', caseStudy: 'tutoz' };
    const path = window.location.pathname.toLowerCase().replace(/\/$/, '');
    const hash = window.location.hash.toLowerCase().replace(/^#/, '');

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

  // Keep page title synchronized
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

  const openCaseStudy = (projectId = 'tutoz') => {
    setSelectedCaseStudy(projectId);
    setCurrentPage('case-study');
    setMobileMenuOpen(false);

    window.history.pushState(
      { page: 'case-study', projectId }, 
      '', 
      `/works#case-study-${projectId}`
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
      path = `/works#case-study-${selectedCaseStudy || 'tutoz'}`;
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
