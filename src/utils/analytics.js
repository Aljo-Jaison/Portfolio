const CLARITY_PROJECT_ID = 'zqbv3jc6ee';
let initialized = false;

function isProductionHost() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return import.meta.env.PROD && host !== 'localhost' && host !== '127.0.0.1';
}

export function initAnalytics() {
  if (initialized || !isProductionHost()) return;
  initialized = true;

  // Initialize Microsoft Clarity queue and inject script tag in production only
  window.clarity =
    window.clarity ||
    function (...args) {
      (window.clarity.q = window.clarity.q || []).push(args);
    };

  if (!document.querySelector(`script[src*="clarity.ms/tag/${CLARITY_PROJECT_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
    document.head.appendChild(script);
  }

  // Delegated click tracking for Resume downloads and outbound links
  document.addEventListener('click', (e) => {
    const link = e.target?.closest?.('a');
    if (!link || typeof window.clarity !== 'function') return;

    const href = link.getAttribute('href') || '';
    if (href.includes('Resume.pdf')) {
      window.clarity('event', 'resume_download');
    } else if (href.startsWith('http') && !href.includes('aljokjportfolio.vercel.app')) {
      window.clarity('set', 'last_outbound', href);
      window.clarity('event', 'outbound_click');
    }
  });
}

export function trackPageView(page, caseStudy) {
  if (!isProductionHost() || typeof window.clarity !== 'function') return;
  window.clarity('set', 'page', page);
  if (page === 'case-study' && caseStudy) {
    window.clarity('set', 'case_study', caseStudy);
  }
}
