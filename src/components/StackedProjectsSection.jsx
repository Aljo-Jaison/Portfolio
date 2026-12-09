import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const projectCards = [
  {
    id: 'columsprout',
    eyebrow: '01 — AI Commerce · B2B SaaS',
    categoryColor: 'text-[#423EC7]',
    title: 'Columsprout AI',
    headline: 'Designing an AI-powered commerce experience from 0 to 1',
    description:
      'Established the foundational design system and designed merchant workflows and customer-facing AI interactions for an emerging commerce platform.',
    meta: {
      role: 'Founding Product Designer',
      contribution: 'End-to-end product design',
      focus: 'AI interactions & SaaS UX',
      projectType: 'Early-stage product',
    },
    buttonText: 'Visit Columsprout AI',
    link: 'https://columsprout.ai/',
    domain: 'columsprout.ai',
    bgCard: 'bg-[#F6F5FF]',
    buttonBg: 'bg-[#D6CFB6] hover:bg-[#CFC9A8]',
    buttonTextCol: 'text-zinc-950',
    heroImage: '/assets/case-studies/columsprout/columsprout-hero-mockup-hd.webp',
    isNdaMockup: true,
    tagline: 'Turning storefront conversations into confident purchases',
  },
  {
    id: 'tutoz',
    eyebrow: '02 — EdTech · AI Mobile App',
    categoryColor: 'text-[#0284C7]',
    title: 'Tutoz',
    headline: 'Designing step-by-step AI learning for STEM students',
    description:
      'Designed the mobile learning experience in collaboration with IIT Palakkad—simplifying photo doubt capture, Socratic explanations, and smart revision notebooks.',
    meta: {
      role: 'UI/UX Design Intern',
      contribution: 'Mobile UX & usability testing',
      focus: 'EdTech & AI workflows',
      projectType: 'Shipped mobile product',
    },
    buttonText: 'Visit Tutoz',
    link: 'https://tutoz.in/',
    domain: 'tutoz.in',
    bgCard: 'bg-[#F0F9FF]',
    buttonBg: 'bg-[#E0F2FE] hover:bg-[#BAE6FD]',
    buttonTextCol: 'text-sky-950',
    heroImage: '/assets/case-studies/tutoz/tutoz-hero-mockup.webp',
    tagline: 'Where Every Doubt Leads to Discovery',
  },
  {
    id: 'ceknpy',
    eyebrow: '03 — Higher Education · Institutional Web',
    categoryColor: 'text-[#16A34A]',
    title: 'College of Engineering Karunagappally',
    headline: 'Restructuring a government engineering portal for clarity',
    description:
      'Redesigned the information architecture and built the responsive frontend for CEK—making notices, departments, and campus resources effortless on mobile.',
    meta: {
      role: 'UI/UX Designer & Developer',
      contribution: 'IA, UI & frontend build',
      focus: 'Accessible responsive web',
      projectType: 'Institutional redesign',
    },
    buttonText: 'Visit CEK Website',
    link: 'https://ceknpy.vercel.app/',
    domain: 'ceknpy.vercel.app',
    bgCard: 'bg-[#F0FDF4]',
    buttonBg: 'bg-[#DCFCE7] hover:bg-[#BBF7D0]',
    buttonTextCol: 'text-emerald-950',
    heroImage: '/assets/case-studies/cek/cek-hero-macbook-mockup.webp',
    tagline: 'Official Institutional Campus Web Portal',
  },
  {
    id: 'onequestion',
    eyebrow: '04 — Mobile UX Audit · Product Redesign',
    categoryColor: 'text-[#34483B]',
    title: 'One Question',
    headline: 'Reimagining the daily self-reflection experience',
    description:
      'Conducted a 10-issue heuristic UX audit, restructured the information architecture, and designed a calm, editorial 20-screen UI system with a 43-frame Figma prototype.',
    meta: {
      role: 'Product Designer',
      contribution: 'UX audit & UI redesign',
      focus: 'Mobile UX & design systems',
      projectType: 'Hiring assessment',
    },
    buttonText: 'Figma Prototype',
    link: 'https://www.figma.com/proto/DPeXBnlxdMJTEQlwH5tFAg?node-id=10-308&scaling=scale-down&starting-point-node-id=10%3A308',
    domain: 'figma.com/proto',
    bgCard: 'bg-[#F7F5EE]',
    buttonBg: 'bg-[#34483B] hover:bg-[#242A24]',
    buttonTextCol: 'text-white',
    heroImage: '/assets/case-studies/onequestion/hero-cover.webp',
    tagline: 'A moment for yourself.',
  },
  {
    id: 'mkskab',
    eyebrow: '05 — B2B Industrial · Contracting Web',
    categoryColor: 'text-[#0A2643]',
    title: 'MK SKAB General Constructions',
    headline: 'Elevating B2B trust and heavy fleet discovery',
    description:
      'Designed and developed the corporate web presence for a Saudi industrial contractor, structuring 12 service divisions and a direct RFQ inquiry funnel.',
    meta: {
      role: 'UI/UX Designer & Developer',
      contribution: 'Brand identity & web build',
      focus: 'B2B fleet & RFQ funnel',
      projectType: 'Client web platform',
    },
    buttonText: 'Visit MK SKAB',
    link: 'https://www.mkskab.com/',
    domain: 'mkskab.com',
    bgCard: 'bg-[#F3F8FD]',
    buttonBg: 'bg-[#F9B706] hover:bg-[#D89B05]',
    buttonTextCol: 'text-[#0A2643]',
    heroImage: '/assets/case-studies/mkskab/mkskab-hero-macbook-mockup.webp',
    tagline: 'Civil Engineering, Heavy Equipment & Contracting KSA',
  },
];

export default function StackedProjectsSection({
  title = "Products I've worked on",
  subtitle = 'Worked closely with the clients to understand their business goals and the needs of their target audience, designing interfaces that solved core problems and elevated their brand.',
  excludeIds = [],
  limit = null,
  showViewAllCta = false,
}) {
  const { openCaseStudy, navigate } = useNavigation();

  const filteredCards = projectCards.filter((card) => !excludeIds.includes(card.id));
  const visibleCards = limit ? filteredCards.slice(0, limit) : filteredCards;

  return (
    <section id="works" className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100">
      <div className="site-container">
        
        {/* Section Header with Sketchpad Illustration */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 sm:mb-10 md:mb-14">
          <div className="space-y-3 flex-1 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              {title}
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Sketchpad / Notepad Illustration */}
          <div className="hidden md:flex items-center justify-center shrink-0 w-24 sm:w-28 h-20 sm:h-24">
            <img 
              src="/assets/cards/notepad.webp" 
              alt="Design Notepad" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Scrollable Stack Container */}
        <div className="relative pb-2">
          {visibleCards.map((card, index) => (
            <div
              key={card.id}
              style={{
                zIndex: index + 10,
                '--card-top': `${80 + index * 42}px`,
              }}
              className={`relative lg:sticky top-auto lg:top-[var(--card-top)] ${card.bgCard} rounded-2xl sm:rounded-3xl border border-zinc-200/50 shadow-[0_12px_36px_rgba(0,0,0,0.04)] mb-6 sm:mb-8 lg:mb-12 last:mb-0 transition-all duration-300 overflow-hidden`}
            >
              <div className="p-5 sm:p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Structured Project Summary + 2x2 Metadata Grid + CTAs */}
                  <div className="lg:col-span-6 space-y-5">
                    
                    {/* Numbered Category Eyebrow */}
                    <div>
                      <span className={`text-xs sm:text-sm font-semibold tracking-tight ${card.categoryColor}`}>
                        {card.eyebrow}
                      </span>
                    </div>

                    {/* Title, Sub-headline & Concise Description */}
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-sm sm:text-base font-bold text-zinc-900 leading-snug">
                        {card.headline}
                      </p>
                      <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed pt-0.5">
                        {card.description}
                      </p>
                    </div>

                    {/* 2x2 Metadata Grid matching reference */}
                    <div className="pt-4 border-t border-zinc-200/80 grid grid-cols-2 gap-x-6 gap-y-3.5">
                      <div className="space-y-0.5">
                        <span className="text-[11px] sm:text-xs font-medium text-zinc-500 block">
                          Role
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-950 block">
                          {card.meta.role}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] sm:text-xs font-medium text-zinc-500 block">
                          Contribution
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-950 block">
                          {card.meta.contribution}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] sm:text-xs font-medium text-zinc-500 block">
                          Focus
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-950 block">
                          {card.meta.focus}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[11px] sm:text-xs font-medium text-zinc-500 block">
                          Project type
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-zinc-950 block">
                          {card.meta.projectType}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons: Case Study + Visit Live Site */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(card.id)}
                        className={`inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[170px] px-4 py-2.5 rounded-xl ${card.buttonBg} ${card.buttonTextCol} text-xs sm:text-sm font-bold transition-all group cursor-pointer shadow-2xs hover:shadow-xs`}
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </button>

                      <a
                        href={card.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[170px] px-4 py-2.5 rounded-xl bg-white/90 hover:bg-white border border-zinc-200/80 text-zinc-900 text-xs sm:text-sm font-bold transition-all group shadow-2xs hover:shadow-xs"
                      >
                        <span>{card.buttonText}</span>
                        <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                      </a>
                    </div>

                  </div>

                  {/* Right Column: Case Study Hero Mockup Preview (Unchanged) */}
                  <div className="lg:col-span-6 flex items-center justify-center">
                    <div
                      onClick={() => openCaseStudy(card.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCaseStudy(card.id); } }}
                      className="w-full bg-white rounded-2xl shadow-sm border border-zinc-200/70 p-4 sm:p-6 aspect-[4/3] flex flex-col justify-between relative group hover:shadow-md hover:border-zinc-300 transition-all duration-300 cursor-pointer"
                    >
                      {/* Hero Device Mockup */}
                      <div className="flex-1 flex flex-col items-center justify-center overflow-hidden py-2 px-2">
                        <img 
                          src={card.heroImage} 
                          alt={`${card.title} product mockup`}
                          loading="lazy"
                          decoding="async"
                          className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-sm"
                        />
                        {card.isNdaMockup && (
                          <span className="mt-1.5 text-[10px] text-zinc-500 font-medium tracking-tight">
                            * Representative mockup (production screens under NDA)
                          </span>
                        )}
                      </div>

                      {/* Bottom Domain / Tagline Indicator */}
                      <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
                        <span className="text-[11px] sm:text-xs font-semibold text-zinc-600 tracking-wide uppercase truncate">
                          {card.tagline}
                        </span>
                        <span className="text-[11px] font-medium text-zinc-500 shrink-0">
                          {card.domain}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {showViewAllCta && (
          <div className="mt-6 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('works')}
              className="btn-primary px-7 py-3.5 text-sm rounded-xl inline-flex items-center gap-2.5 shadow-sm group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2"
            >
              <span>View all works</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
