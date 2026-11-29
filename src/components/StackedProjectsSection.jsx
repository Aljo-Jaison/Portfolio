import React from 'react';
import { ArrowUpRight, ExternalLink, ArrowRight } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const projectCards = [
  {
    id: 'columsprout',
    category: 'SaaS eCommerce',
    categoryColor: 'text-[#423EC7]',
    title: 'Columsprout AI',
    tagline: 'Turning storefront conversations into confident purchases',
    description: 'An AI commerce platform that gives D2C brands an on-site AI assistant and a merchant backoffice to deliver brand-aligned, real-time support and drive conversions.',
    buttonText: 'Visit Columsprout AI',
    link: 'https://columsprout.ai/',
    domain: 'columsprout.ai',
    bgCard: 'bg-[#F6F5FF]',
    buttonBg: 'bg-[#D6CFB6] hover:bg-[#CFC9A8]',
    buttonTextCol: 'text-zinc-950',
    logoSrc: '/assets/clients/columsprout.webp',
    heroImage: '/assets/case-studies/columsprout/columsprout-hero-mockup-hd.webp',
    isNdaMockup: true,
    tags: ['B2B SaaS', 'AI Commerce', '0 → 1 Product', 'Founding Designer'],
  },
  {
    id: 'tutoz',
    category: 'EdTech & AI Learning',
    categoryColor: 'text-[#0284C7]',
    title: 'Tutoz',
    tagline: 'Where Every Doubt Leads to Discovery',
    description: 'India’s first AI-powered learning app developed in collaboration with IIT Palakkad. Delivering 24/7 personalized tutoring, adaptive STEM explanations, and interactive doubt resolution.',
    buttonText: 'Visit Tutoz',
    link: 'https://tutoz.in/',
    domain: 'tutoz.in',
    bgCard: 'bg-[#F0F9FF]',
    buttonBg: 'bg-[#E0F2FE] hover:bg-[#BAE6FD]',
    buttonTextCol: 'text-sky-950',
    logoSrc: '/assets/clients/tutoz.webp',
    heroImage: '/assets/case-studies/tutoz/tutoz-hero-mockup.webp',
    tags: ['EdTech', 'AI Learning App', 'IIT Palakkad', 'STEM Education'],
  },
  {
    id: 'ceknpy',
    category: 'Higher Ed & Institutional Web',
    categoryColor: 'text-[#16A34A]',
    title: 'College of Engineering Karunagappally',
    tagline: 'Official Institutional Campus Web Portal',
    description: 'Redesigned the official digital campus portal for CEK (IHRD, Govt. of Kerala), centralizing academic departments, admissions, placements, and student resources into an accessible, responsive experience.',
    buttonText: 'Visit CEK Website',
    link: 'https://ceknpy.vercel.app/',
    domain: 'ceknpy.vercel.app',
    bgCard: 'bg-[#F0FDF4]',
    buttonBg: 'bg-[#DCFCE7] hover:bg-[#BBF7D0]',
    buttonTextCol: 'text-emerald-950',
    logoSrc: '/assets/clients/ceknpy.webp',
    heroImage: '/assets/case-studies/cek/cek-hero-macbook-mockup.webp',
    tags: ['Higher Education', 'Institutional Portal', 'UI/UX Redesign', 'WCAG 2.2 AA'],
  },
  {
    id: 'mkskab',
    category: 'Engineering & Industrial Contracting',
    categoryColor: 'text-[#0A2643]',
    title: 'MK SKAB General Constructions',
    tagline: 'Civil Engineering, Heavy Equipment & Contracting KSA',
    description: 'Corporate web presence for a premier industrial contracting group in Saudi Arabia, highlighting heavy machinery rental fleets, infrastructure engineering, and turn-key industrial services.',
    buttonText: 'Visit MK SKAB',
    link: 'https://www.mkskab.com/',
    domain: 'mkskab.com',
    bgCard: 'bg-[#F3F8FD]',
    buttonBg: 'bg-[#F9B706] hover:bg-[#D89B05]',
    buttonTextCol: 'text-[#0A2643]',
    logoSrc: '/assets/clients/mkskab.webp',
    heroImage: '/assets/case-studies/mkskab/mkskab-hero-macbook-mockup.webp',
    tags: ['Industrial Contracting', 'Heavy Equipment Fleet', 'Civil Engineering', 'Corporate Web'],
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
                  
                  {/* Left Column: Details & Tags */}
                  <div className="lg:col-span-6 space-y-6">
                    
                    {/* Category Label */}
                    <div>
                      <span className={`text-xs sm:text-sm font-bold tracking-tight uppercase ${card.categoryColor}`}>
                        {card.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    {/* Feature & Domain Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {card.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/80 border border-zinc-200/60 text-zinc-700 shadow-2xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons: Case Study + Visit Live Site */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(card.id)}
                        className={`inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[170px] px-4 py-2.5 rounded-xl ${card.buttonBg} ${card.buttonTextCol} text-xs sm:text-sm font-bold transition-all group cursor-pointer shadow-2xs hover:shadow-xs`}
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                      </button>

                      <a
                        href={card.link}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-between w-full sm:w-auto sm:min-w-[170px] px-4 py-2.5 rounded-xl bg-white/90 hover:bg-white border border-zinc-200/80 text-zinc-900 text-xs sm:text-sm font-bold transition-all group shadow-2xs hover:shadow-xs`}
                      >
                        <span>{card.buttonText}</span>
                        <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>

                  </div>

                  {/* Right Column: Case Study Hero Mockup Preview */}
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
                          <span className="mt-1.5 text-[10px] text-zinc-400 font-medium tracking-tight">
                            * Representative mockup (production screens under NDA)
                          </span>
                        )}
                      </div>

                      {/* Bottom Domain / Tagline Indicator */}
                      <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
                        <span className="text-[11px] sm:text-xs font-semibold text-zinc-500 tracking-wide uppercase truncate">
                          {card.tagline}
                        </span>
                        <span className="text-[11px] font-medium text-zinc-400 shrink-0">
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
