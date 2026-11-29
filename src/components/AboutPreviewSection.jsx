import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

export default function AboutPreviewSection() {
  const { navigate } = useNavigation();

  return (
    <section
      aria-labelledby="about-preview-heading"
      className="py-12 sm:py-16 md:py-24 bg-white border-t border-zinc-100"
    >
      <div className="site-container">
        <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50/60 p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-5">
              <h2
                id="about-preview-heading"
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-zinc-950 tracking-tight leading-[1.15]"
              >
                A designer with an engineering mindset.
              </h2>

              <p className="w-full text-sm sm:text-base text-zinc-700 leading-[1.7]">
                My background in Computer Science Engineering shapes how I approach product design. I'm interested in the intersection of human behavior, technology and thoughtful digital experiences.
              </p>

              <div className="pt-1">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('about');
                  }}
                  className="btn-secondary px-5 py-2.5 text-xs sm:text-sm rounded-xl inline-flex items-center gap-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
                >
                  <span>Get to know me</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Full Uncropped Personal Portrait (75% scale, Grayscale -> Color on hover) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-44 sm:w-48 md:w-56 aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-sm select-none group">
                <img
                  src="/assets/sections/aljo-portrait.webp"
                  alt="Aljo K J — Product Designer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain filter grayscale-0 lg:grayscale transition-all duration-500 ease-out lg:group-hover:grayscale-0 group-hover:scale-[1.02]"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
