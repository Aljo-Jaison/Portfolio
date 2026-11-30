import React from 'react';
import { Menu, X, Download } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

export default function Navbar() {
  const { currentPage, navigate, mobileMenuOpen, setMobileMenuOpen } = useNavigation();

  const navLinks = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'works', label: 'Work', href: '/works' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'faq', label: 'FAQ', href: '/#how-i-work', targetId: 'how-i-work', targetPage: 'home' },
    { id: 'contact', label: 'Contact', href: '/contact' },
  ];

  const handleNavClick = (link, e) => {
    if (e) e.preventDefault();
    if (link.targetId) {
      navigate(link.targetPage || 'home', { targetId: link.targetId });
    } else {
      navigate(link.id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200/70 transition-colors duration-200">
      <div className="site-container py-3.5 sm:py-4 flex items-center justify-between relative z-50">
        
        {/* Brand Logo */}
        <a 
          href="/" 
          onClick={(e) => handleNavClick({ id: 'home' }, e)}
          className="flex items-center gap-2 group shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2" 
          aria-label="Aljo K J - Home"
        >
          <img 
            src="/assets/logo-black.png" 
            alt="Aljo K J Logo" 
            className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-7 text-[14px] sm:text-[15px]">
          {navLinks.map((link) => {
            const isActive =
              link.id !== 'faq' &&
              (currentPage === link.id || (link.id === 'works' && currentPage === 'case-study'));

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(link, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors py-1 relative whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-4 ${
                  isActive
                    ? 'font-bold text-zinc-950'
                    : 'font-medium text-zinc-700 hover:text-zinc-950'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-zinc-950 rounded-full" />
                )}
              </a>
            );
          })}

          {/* Primary Resume Download Button */}
          <a
            href="/Aljo_KJ_Product_Designer_Resume.pdf"
            download="Aljo_KJ_Product_Designer_Resume.pdf"
            className="btn-primary px-4 py-2 text-xs sm:text-sm rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
            title="Download Resume (PDF)"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        {/* Mobile Navigation controls */}
        <div className="md:hidden flex items-center gap-2">
          <a
            href="/Aljo_KJ_Product_Designer_Resume.pdf"
            download="Aljo_KJ_Product_Designer_Resume.pdf"
            className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
            title="Download Resume (PDF)"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-zinc-800 hover:text-zinc-950 rounded-lg hover:bg-zinc-100/80 transition-colors cursor-pointer relative z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-zinc-950" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <nav aria-label="Mobile Navigation" className="relative z-50 md:hidden bg-white border-b border-zinc-200/80 px-6 py-5 space-y-3 text-sm shadow-2xl">
          {navLinks.map((link) => {
            const isActive =
              link.id !== 'faq' &&
              (currentPage === link.id || (link.id === 'works' && currentPage === 'case-study'));

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(link, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`block py-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold text-zinc-950'
                    : 'font-medium text-zinc-700 hover:text-zinc-950'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="pt-2 border-t border-zinc-100">
            <a
              href="/Aljo_KJ_Product_Designer_Resume.pdf"
              download="Aljo_KJ_Product_Designer_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
