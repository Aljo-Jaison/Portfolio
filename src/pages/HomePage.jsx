import React from 'react';
import Hero from '../components/Hero';
import SocialProof from '../components/SocialProof';
import StackedProjectsSection from '../components/StackedProjectsSection';
import WhatIBringSection from '../components/WhatIBringSection';
import AboutPreviewSection from '../components/AboutPreviewSection';
import HowIWorkSection from '../components/HowIWorkSection';
// import WhenICanHelp from '../components/WhenICanHelp';
// import LookingForSection from '../components/LookingForSection';
import { useNavigation } from '../context/NavigationContext';
import { ArrowRight, FileText } from 'lucide-react';

export default function HomePage() {
  const { navigate } = useNavigation();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* Client Logos Ribbon ("TEAMS AND ORGANIZATIONS I'VE WORKED WITH") */}
      <SocialProof />

      {/* Selected Works (Sticky 3-Project Showcase: Columsprout AI, Tutoz, CEK) */}
      <StackedProjectsSection
        title="Selected Works"
        subtitle="Selected case studies across AI SaaS, EdTech mobile, and accessible web experiences."
        excludeIds={['onequestion', 'mkskab']}
        limit={3}
        showViewAllCta={true}
      />

      {/* Commented out per portfolio restructuring */}
      {/* <WhenICanHelp /> */}
      {/* <LookingForSection /> */}

      {/* What I bring to a product team */}
      <WhatIBringSection />

      {/* Small About Me Preview */}
      <AboutPreviewSection />

      {/* How I Work / FAQ Accordion */}
      <HowIWorkSection />

      {/* Final Opportunity & Contact Banner */}
      <section aria-labelledby="home-cta-heading" className="py-12 sm:py-16 md:py-20 bg-zinc-50 border-t border-zinc-200/70">
        <div className="site-container">
          <div className="max-w-4xl mx-auto">
            {/* Hidden Explore Products Card per restructuring */}
            {/* Contact Opportunity Card */}
            <div className="bg-zinc-950 text-white rounded-3xl p-8 sm:p-10 md:p-12 border border-zinc-800 shadow-md flex flex-col justify-between space-y-6">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
                  <span>Open to new opportunities</span>
                </div>
                <h2
                  id="home-cta-heading"
                  className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
                >
                  Let's build thoughtful products together.
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  I'm currently exploring Product Designer and UI/UX Designer opportunities where I can contribute to meaningful products and grow alongside experienced teams.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 text-sm font-bold transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </button>

                <a
                  href="/Aljo_KJ_Product_Designer_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-700 bg-transparent hover:bg-white hover:text-zinc-950 hover:border-white text-white text-sm font-semibold transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  <FileText className="w-4 h-4 text-zinc-300 group-hover:text-zinc-950 transition-colors" aria-hidden="true" />
                  <span>View résumé</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
