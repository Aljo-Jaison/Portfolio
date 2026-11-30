import React from 'react';
import { Download } from 'lucide-react';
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
            
            {/* Availability green pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF8EF] border border-[#BCE8CA]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" aria-hidden="true"></span>
              <span className="text-xs font-semibold text-[#15803D] tracking-tight">
                Open to product design opportunities
              </span>
            </div>

            {/* Headline Group */}
            <div className="space-y-2.5">
              <p className="text-lg sm:text-xl font-semibold text-zinc-900 tracking-tight">
                Hey, I'm Aljo K J.
              </p>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-950 tracking-tight leading-[1.08]">
                Product Designer.
              </h1>
              
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed pt-1">
                I design intuitive experiences for complex digital products, combining user-centered thinking, scalable systems and technical understanding across AI, SaaS and mobile applications.
              </p>
            </div>

            {/* Hero CTAs: Explore my work & Resume */}
            <div id="hero-ctas" className="w-full grid grid-cols-2 gap-3 pt-1 sm:flex sm:w-auto sm:items-center">
              <a
                href="/works"
                onClick={(e) => { e.preventDefault(); navigate('works'); }}
                className="btn-primary w-full sm:w-auto px-5 sm:px-6 py-3 text-xs sm:text-sm rounded-lg tracking-normal cursor-pointer flex items-center justify-center text-center"
              >
                Explore my work
              </a>

              <a
                href="/Aljo_KJ_Product_Designer_Resume.pdf"
                download="Aljo_KJ_Product_Designer_Resume.pdf"
                className="btn-secondary w-full sm:w-auto px-5 sm:px-6 py-3 text-xs sm:text-sm rounded-lg tracking-normal cursor-pointer inline-flex items-center justify-center gap-2 text-center"
                title="Download Resume (PDF)"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>

          </div>

          {/* Right Column: Character Illustration Lottie Animation */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <HeroIllustration />
          </div>

        </div>
      </div>
    </section>
  );
}
