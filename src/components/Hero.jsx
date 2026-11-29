import React from 'react';
import HeroIllustration from './HeroIllustration';
import { useNavigation } from '../context/NavigationContext';

export default function Hero() {
  const { navigate } = useNavigation();
  return (
    <section id="home" className="relative pt-6 pb-10 sm:pt-8 sm:pb-14 md:pt-14 md:pb-24 bg-white overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Content & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left max-w-xl">
            
            {/* "Available for work" green pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF8EF] border border-[#BCE8CA]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
              <span className="text-xs font-medium text-[#16A34A] tracking-tight">
                Available for work
              </span>
            </div>

            {/* Headline Group */}
            <div className="space-y-2">
              <p className="text-lg sm:text-xl font-semibold text-zinc-900 tracking-tight flex items-center gap-2">
                <span>👋 Hi! I'm Aljo K J & your go-to</span>
              </p>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-950 tracking-tight leading-[1.08]">
                Product Designer
              </h1>
              
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed pt-1">
                I turn complex digital workflows into intuitive experiences, with a focus on AI products, SaaS platforms and scalable design systems.
              </p>
            </div>

            {/* Hero CTAs: Explore my works, About, and Contact */}
            <div id="hero-ctas" className="w-full grid grid-cols-2 gap-3 pt-1 sm:flex sm:w-auto sm:items-center">
              {/* CTA 1: Explore my works */}
              <a
                href="/works"
                onClick={(e) => { e.preventDefault(); navigate('works'); }}
                className="btn-primary w-full sm:w-auto px-4 sm:px-6 py-3 text-xs sm:text-sm rounded-lg tracking-normal cursor-pointer flex items-center justify-center text-center"
              >
                Explore my works
              </a>

              {/* CTA 2: About */}
              <a
                href="/about"
                onClick={(e) => { e.preventDefault(); navigate('about'); }}
                className="btn-secondary w-full sm:w-auto px-4 sm:px-6 py-3 text-xs sm:text-sm rounded-lg tracking-normal cursor-pointer flex items-center justify-center text-center"
              >
                About
              </a>

              {/* CTA 3: Contact */}
              <a
                href="/contact"
                onClick={(e) => { e.preventDefault(); navigate('contact'); }}
                className="hidden sm:inline-flex btn-secondary px-6 py-3 text-sm rounded-lg tracking-normal cursor-pointer items-center justify-center text-center"
              >
                Contact
              </a>
            </div>

          </div>

          {/* Right Column: Exact Character Illustration Lottie Animation */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  );
}
