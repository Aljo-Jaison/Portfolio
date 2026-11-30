import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, ExternalLink, Check, Sparkles, 
  Search, FileText, Lightbulb, Layout, Play, RefreshCw,
  Building2, Users, Briefcase, Bell, MessageSquare, Heart, 
  Target, Zap, CheckCircle2, ChevronRight, Monitor,
  Compass, ShieldCheck, Smartphone, User, Cloud, Lock, ZoomIn, X, LayoutGrid,
  Phone, Wrench, Truck, HardHat, FileSpreadsheet, Layers, Send, TrendingUp,
  Award, Clock, CheckCheck, Eye, BookOpen, Brain
} from 'lucide-react';
import { CaseStudyProjectSnapshot, CaseStudyAdditionalTopics } from './CaseStudyFrameworkSections';

export default function MkskabCaseStudyView({ 
  onBack, 
  onNextProject, 
  allProjects = [], 
  currentId = 'mkskab', 
  onSwitchProject 
}) {
  const [activeModalScreen, setActiveModalScreen] = useState(null);

  // 3 Core Desktop Screens for MK SKAB
  const desktopScreens = [
    {
      id: 'homepage',
      title: 'Homepage',
      url: 'mkskab.com',
      image: '/assets/case-studies/mkskab/screen-homepage.webp'
    },
    {
      id: 'services',
      title: 'Services & Capabilities',
      url: 'mkskab.com/services',
      image: '/assets/case-studies/mkskab/screen-services.webp'
    },
    {
      id: 'rfq',
      title: 'Project Quotation & RFQ',
      url: 'mkskab.com/contact',
      image: '/assets/case-studies/mkskab/screen-rfq.webp'
    }
  ];

  return (
    <div className="w-full bg-white text-zinc-900 font-sans selection:bg-[#0A2643] selection:text-white">
      
      {/* Standard Site Container matching the rest of the portfolio */}
      <div className="site-container pt-6 sm:pt-8 pb-24 sm:pb-36 space-y-16 sm:space-y-24">
        
        {/* =========================================================================
            TOP ACTION BAR: Back to Works & Project Quick Switcher
            ========================================================================= */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-zinc-100 pb-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-all cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Works</span>
          </button>

          {allProjects && allProjects.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto py-1">
              {allProjects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => onSwitchProject && onSwitchProject(proj.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    currentId === proj.id
                      ? 'bg-zinc-950 text-white shadow-xs'
                      : 'bg-zinc-100/90 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80'
                  }`}
                >
                  {proj.title}
                </button>
              ))}

              <a
                href="https://www.mkskab.com/"
                target="_blank"
                rel="noreferrer"
                className="ml-2 hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
              </a>
            </div>
          )}
        </div>

        {/* =========================================================================
            1. HERO / HEADER SECTION (Clean Hero without extra category or subtext)
            ========================================================================= */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
            
            {/* Left Column: Project Info & CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-[1.08]">
                  MK SKAB<br />
                  <span className="text-[#D89B05]">General Constructions.</span>
                </h1>
                <p className="text-base sm:text-lg font-bold text-zinc-800 tracking-tight">
                  Building a credible digital presence for industrial contracting, heavy equipment solutions, and infrastructure projects in Saudi Arabia.
                </p>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal pt-1">
                  A comprehensive B2B digital transformation for MK SKAB General Constructions, an industrial contracting and heavy machinery rental leader in Riyadh. Designed to establish enterprise credibility, provide instant machinery fleet specification access, and convert high-value infrastructure tender inquiries into qualified RFQ leads.
                </p>
              </div>

              {/* Pill tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['B2B Corporate Website', 'Heavy Machinery Fleet', 'RFQ Lead Generation', 'Responsive Web'].map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-100/90 border border-zinc-200/80 text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://www.mkskab.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>Explore Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center: Authentic MacBook Pro Mockup (4 cols) */}
            <div className="lg:col-span-4 relative flex items-center justify-center">
              <div className="relative select-none w-full max-w-[540px] 2xl:max-w-[620px] mx-auto flex items-center justify-center py-2">
                <img 
                  src="/assets/case-studies/mkskab/mkskab-hero-macbook-mockup.webp" fetchpriority="high" decoding="async" 
                  alt="MK SKAB General Constructions Website on MacBook Pro" 
                  className="w-full h-auto object-contain select-none drop-shadow-xs transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
                  onClick={() => setActiveModalScreen({
                    title: 'MK SKAB General Constructions Desktop Experience',
                    url: 'mkskab.com',
                    image: '/assets/case-studies/mkskab/mkskab-hero-macbook-mockup.webp'
                  })}
                />
              </div>
            </div>

            {/* Right Column: Tools Used Card (3 cols) */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full min-w-[270px] max-w-[360px] bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-4">
                <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                  Tools Used
                </h4>

                <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                  {/* Figma */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 38 57" fill="none">
                      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                    </svg>
                    <span className="truncate">Figma</span>
                  </div>

                  {/* FigJam */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-purple-600 text-white flex items-center justify-center text-[9px] font-black shrink-0">FJ</span>
                    <span className="truncate">FigJam</span>
                  </div>

                  {/* Miro */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#FFD02F] text-zinc-950 flex items-center justify-center text-[9px] font-black shrink-0">M</span>
                    <span className="truncate">Miro</span>
                  </div>

                  {/* Adobe Illustrator */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#330000] text-[#FF9A00] flex items-center justify-center text-[9px] font-black shrink-0">Ai</span>
                    <span className="truncate">Illustrator</span>
                  </div>

                  {/* Adobe Photoshop */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#001E36] text-[#31A8FF] flex items-center justify-center text-[9px] font-black shrink-0">Ps</span>
                    <span className="truncate">Photoshop</span>
                  </div>

                  {/* React / Tailwind */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#0284C7] text-white flex items-center justify-center text-[9px] font-black shrink-0">TW</span>
                    <span className="truncate">React / CSS</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            2. PROJECT OVERVIEW (3 Cards with Consistent Neutral Palette)
            ========================================================================= */}
        <section id="overview" className="space-y-6 scroll-mt-24">
          <CaseStudyProjectSnapshot projectId="mkskab" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Project Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Briefcase className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Project Overview</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Establish a modern digital presence showcasing heavy civil engineering, industrial contracting, and heavy machinery rental services across the Kingdom of Saudi Arabia.
              </p>
            </div>

            {/* Card 2: My Scope */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Compass className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">My Scope</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Full responsive web UX/UI design, interactive heavy machinery fleet directory, structured services catalog, and direct RFQ quotation capture funnels.
              </p>
            </div>

            {/* Card 3: Who It's For */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Users className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Who It's For</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Enterprise EPC contractors, procurement managers, project directors, site supervisors, and government tender authorities looking for certified machinery & execution capability.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CONTEXT & CHALLENGE (3 Horizontal Cards with Neutral Icon Palette)
            ========================================================================= */}
        <section id="challenge" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Context & Challenge
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Complex services. High-stakes decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <ShieldCheck className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Establishing B2B Trust</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Communicating enterprise reliability, safety standards, and project track record to international contractors and government entities.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Truck className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Fleet Discovery to RFQ</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Transforming a large physical machinery fleet into an intuitive, filterable digital directory that drives qualified quotation requests.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Building2 className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Regional Relevance</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Aligning design language and content hierarchy with Saudi Vision 2030 standards while catering to regional procurement habits.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. USER RESEARCH (Matching CEK & Tutoz Persona Cards + Empathy Matrix)
            ========================================================================= */}
        <section id="research" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              User Research
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Understanding the buyers: how site managers and corporate procurement officers navigate equipment selection.
            </p>
          </div>

          {/* Research Layout: Left 4 Audience Groups + Right 2 Persona Empathy Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: 4 Audience Groups (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              {[
                { 
                  title: 'EPC Project Managers', 
                  desc: 'Site execution & machinery deployment.',
                  icon: <HardHat className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Procurement Directors', 
                  desc: 'Commercial tender evaluation & compliance.',
                  icon: <Building2 className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Site Supervisors', 
                  desc: 'Breakdown replacement & rapid mobilization.',
                  icon: <Truck className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Government Authorities', 
                  desc: 'Saudi Vision 2030 safety & standards.',
                  icon: <ShieldCheck className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                }
              ].map((grp, i) => (
                <div 
                  key={i} 
                  className="p-4 sm:p-4.5 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs flex items-center gap-4 transition-all hover:border-zinc-300"
                >
                  <div className="shrink-0 flex items-center justify-center w-8">
                    {grp.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-zinc-950 tracking-tight">{grp.title}</h4>
                    <p className="text-xs text-zinc-500 leading-tight mt-0.5">{grp.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: 2 Persona Empathy Cards (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Persona 1: Tariq Al-Mansoor (Soft Blue Tint) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#EEF4FB] border border-blue-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-blue-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/avatar-male.webp" 
                        alt="Tariq Al-Mansoor" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Tariq Al-Mansoor</h4>
                      <span className="text-xs font-semibold text-zinc-600">EPC Project Director • Riyadh Infrastructure</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I need quick confirmation that the equipment matches our technical site requirements and is available for deployment."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-blue-100 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    {/* Quadrant 1: Thinks */}
                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        "Will this machinery pass Aramco and site safety clearances?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Frustrated when equipment specs are missing or vague.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Downloadable load charts, boom specs, and certified operators.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Offline calls with dispatchers without real-time availability.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Fahad Al-Harbi (Soft Cream/Warm Tint) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#FEFBF2] border border-amber-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-amber-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/person-laptop.webp" 
                        alt="Fahad Al-Harbi" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Fahad Al-Harbi</h4>
                      <span className="text-xs font-semibold text-zinc-600">Industrial Procurement Lead • Commercial Tenders</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "We look for verified corporate capability, safety certifications, and track record across major industrial infrastructure tenders."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-amber-100 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    {/* Quadrant 1: Thinks */}
                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        "Is MK SKAB commercially pre-qualified for our mega-project RFP?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Pressure to secure certified machinery on tight contractual timelines.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Structured RFQ submission and immediate WhatsApp fast-track.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Generic inquiry forms without turnaround response guarantees.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            5. DESIGN METHODS (Horizontal Connected Nodes Matching CEK & Tutoz)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Design Methods
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                From understanding to interface.
              </p>
            </div>

            {/* Right Column: 6 Connected Nodes on Clean Background (8 cols) */}
            <div className="lg:col-span-8 overflow-x-auto py-2">
              <div className="flex items-start justify-between min-w-[620px] gap-3 relative">
                {/* Connecting Dotted Line */}
                <div className="absolute top-5 left-6 right-6 h-[2px] border-t-2 border-dotted border-zinc-300 -z-0" />

                {[
                  { icon: <Search className="w-4 h-4 text-zinc-800" />, name: 'Discover', desc: 'Client requirements & fleet inventory' },
                  { icon: <FileText className="w-4 h-4 text-zinc-800" />, name: 'Define', desc: 'Architecture & conversion funnels' },
                  { icon: <Lightbulb className="w-4 h-4 text-zinc-800" />, name: 'Ideate', desc: 'Low-fidelity wireframe flows' },
                  { icon: <Layout className="w-4 h-4 text-zinc-800" />, name: 'Wireframe', desc: 'Industrial tokens & specs tables' },
                  { icon: <Play className="w-4 h-4 text-zinc-800" />, name: 'Prototype', desc: 'High-fidelity interactive prototype' },
                  { icon: <CheckCircle2 className="w-4 h-4 text-zinc-800" />, name: 'Refine', desc: 'Validate for clarity and usability' },
                ].map((step, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center text-center relative z-10 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white border border-zinc-300 text-zinc-800 flex items-center justify-center shadow-xs">
                      {step.icon}
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-zinc-950">{step.name}</div>
                    <p className="text-[11px] text-zinc-500 leading-tight max-w-[95px]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            6. INFORMATION ARCHITECTURE (Branching Architecture Diagram)
            ========================================================================= */}
        <section id="architecture" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                MK SKAB / Website Architecture • Content &amp; Conversion Hierarchy
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Information Architecture
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Verified full-site hierarchy of <span className="font-semibold text-zinc-800">mkskab.com</span>, mapping 12 industrial and IT divisions into a streamlined path from capability discovery to RFQ submission.
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-white border border-zinc-300 inline-block" />
                <span>Homepage section</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#E6EFEA] border border-[#BFD5C9] inline-block" />
                <span>Linked destination</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-zinc-200/80 border border-zinc-300/70 inline-block" />
                <span>Content grouping</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F4F7F6] rounded-3xl p-5 sm:p-7 md:p-8 border border-zinc-200/90 shadow-xs space-y-6">
            {/* Root Node */}
            <div className="flex flex-col items-center">
              <div className="px-7 py-3 rounded-xl bg-[#0A2643] text-white text-center shadow-sm">
                <div className="text-xs sm:text-sm font-bold tracking-wide uppercase">Home Page</div>
                <div className="text-[11px] text-blue-100/80 font-medium">Primary entry point (mkskab.com)</div>
              </div>
              <div className="w-px h-5 bg-zinc-300 hidden lg:block" />
              <div className="w-4/5 h-px bg-zinc-300 hidden lg:block" />
            </div>

            {/* 5 IA Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
              {/* 01 Hero & Trust */}
              <div className="space-y-2.5">
                <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                  <div className="text-[10px] font-mono font-bold text-zinc-500">01</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900">Hero &amp; trust</div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Hero Banner</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Building Tomorrow, Together</li>
                    <li>• Explore Our Services</li>
                    <li>• Get a Quote CTA</li>
                  </ul>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Trust Pillars</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Safety First</li>
                    <li>• Quality Assured</li>
                    <li>• On Time Delivery</li>
                    <li>• Client Satisfaction</li>
                  </ul>
                </div>
              </div>

              {/* 02 About & Philosophy */}
              <div className="space-y-2.5">
                <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                  <div className="text-[10px] font-mono font-bold text-zinc-500">02</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900">About &amp; quality</div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Commitment to Excellence</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Our Vision</li>
                    <li>• Our Mission</li>
                    <li>• Quality Policy</li>
                  </ul>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Why Choose Us</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Our Word is Our Bond</li>
                    <li>• Safety &amp; Environment</li>
                    <li>• Working Together</li>
                    <li>• Customer Satisfaction</li>
                    <li>• Striving for Excellence</li>
                  </ul>
                </div>
              </div>

              {/* 03 Industrial & Contracting */}
              <div className="space-y-2.5">
                <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                  <div className="text-[10px] font-mono font-bold text-zinc-500">03</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900">Industrial services (8)</div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Core Operations</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Heavy Equipment Rental</li>
                    <li>• Human Resources</li>
                    <li>• Construction &amp; Contracting</li>
                    <li>• Industrial Trading</li>
                  </ul>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Specialized Divisions</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Hydraulic / Pneumatic Maint.</li>
                    <li>• Heat Exchange &amp; Boilers</li>
                    <li>• Crusher Materials</li>
                    <li>• Scrap</li>
                  </ul>
                </div>
              </div>

              {/* 04 IT & Low Current */}
              <div className="space-y-2.5">
                <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                  <div className="text-[10px] font-mono font-bold text-zinc-500">04</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900">IT &amp; low current (4)</div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">IT &amp; Infrastructure</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• IT Support</li>
                    <li>• Cable Tray Installation</li>
                    <li>• CCTV Installation</li>
                    <li>• IT Sales — All IT Items</li>
                  </ul>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Conversion Banner</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Have a Project in Mind?</li>
                    <li>• Direct Quote Trigger</li>
                  </ul>
                </div>
              </div>

              {/* 05 RFQ & Footer */}
              <div className="space-y-2.5">
                <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                  <div className="text-[10px] font-mono font-bold text-zinc-500">05</div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-900">RFQ &amp; contact</div>
                </div>
                <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl px-3.5 py-2.5 space-y-0.5">
                  <div className="text-xs font-bold text-[#1A4338]">Request Quote (RFQ)</div>
                  <div className="text-[10px] font-mono text-[#1A4338]/75">/request-quote</div>
                </div>
                <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl px-3.5 py-2.5 space-y-0.5">
                  <div className="text-xs font-bold text-[#1A4338]">Quote Confirmation</div>
                  <div className="text-[10px] font-mono text-[#1A4338]/75">/quote-success</div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                  <div className="text-xs font-bold text-zinc-950">Footer &amp; Hotline</div>
                  <ul className="text-[11px] text-zinc-600 space-y-0.5">
                    <li>• Quick Links &amp; Our Services</li>
                    <li>• info@mkskab.com</li>
                    <li>• +966 53 699 0630</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Fast-Track WhatsApp Bypass Branch */}
            <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-zinc-700">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold text-zinc-900">Fast-Track Direct Route:</span>
                <span>Direct WhatsApp Hotline button bypasses forms for urgent site equipment emergencies (+966 53 699 0630).</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200">
                Under 4 Hours Response
              </span>
            </div>
          </div>

          {/* Key User Journeys */}
          <div className="space-y-6 pt-4">
            <div className="space-y-2 max-w-3xl">
              <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                End-to-End Conversion Paths
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Key User Journeys
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                Tailored to the three primary B2B decision-makers—minimizing friction between capability discovery, compliance checks, and quote submission.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {[
                {
                  persona: 'Journey 01 · Procurement Manager',
                  goal: 'Verify safety credentials, inspect fleet capacity, and submit an RFQ in ≤ 3 steps.',
                  steps: [
                    'Land on Hero & 4-Pillar Trust Bar',
                    'Select Heavy Equipment Rental',
                    'Review Vision, Mission & Quality Policy',
                    'Submit RFQ via /request-quote',
                  ],
                },
                {
                  persona: 'Journey 02 · Site / Project Engineer',
                  goal: 'Bypass multi-field forms for urgent equipment breakdowns or maintenance dispatch.',
                  steps: [
                    'Open Hero or Services Section',
                    'Verify Hydraulic / Maintenance Scope',
                    'Tap Direct WhatsApp Hotline (+966 53 699 0630)',
                    'Receive Dispatch Confirmation (< 4h)',
                  ],
                },
                {
                  persona: 'Journey 03 · Enterprise Contractor',
                  goal: 'Evaluate multi-division capability across civil works, HR, and IT infrastructure.',
                  steps: [
                    'Explore Industrial (8) & IT (4) Divisions',
                    'Review Why Choose Us Pillars',
                    'Click Have a Project in Mind? Banner',
                    'Complete /request-quote → /quote-success',
                  ],
                },
              ].map((journey) => (
                <div
                  key={journey.persona}
                  className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0A2643]">
                      {journey.persona}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-zinc-900 leading-snug">
                      {journey.goal}
                    </p>
                  </div>

                  <ol className="space-y-2.5 pt-2 border-t border-zinc-100">
                    {journey.steps.map((step, i) => (
                      <li key={step} className="flex items-center gap-2.5 text-xs text-zinc-700">
                        <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-900 font-bold text-[10px] flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. DESIGN SYSTEM (Typography, Palette, Buttons, Reusable Components)
            ========================================================================= */}
        <section id="design-system" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Design System
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              A high-contrast, industrial design system designed for heavy machinery, civil engineering authority, and corporate B2B credibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Typography */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Typography</span>
              <div className="space-y-1">
                <span className="text-3xl font-black text-zinc-950 block">Aa</span>
                <span className="text-sm font-bold text-zinc-800 block">Space Grotesk / Inter</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Heavy weights for industrial punch, clean legibility for dense technical equipment specs.
              </p>
            </div>

            {/* 2. Color Palette */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Color Palette</span>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#0A2643] shadow-2xs" title="#0A2643 - Dark Navy" />
                <div className="w-9 h-9 rounded-xl bg-[#F9B706] shadow-2xs" title="#F9B706 - Safety Gold" />
                <div className="w-9 h-9 rounded-xl bg-[#2D87D9] shadow-2xs" title="#2D87D9 - Primary Blue" />
                <div className="w-9 h-9 rounded-xl bg-[#F3F8FD] border border-blue-200/70" title="#F3F8FD - Blue Surface" />
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C6] border border-amber-300/70" title="#FEF3C6 - Amber Surface" />
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Dark Navy (#0A2643), Safety Gold (#F9B706), Primary Blue (#2D87D9), and Clean Slate Surfaces.
              </p>
            </div>

            {/* 3. Buttons & Actions */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Buttons & Actions</span>
              <div className="space-y-2">
                <button className="w-full py-2.5 px-4 rounded-xl bg-[#F9B706] text-[#0A2643] font-bold text-xs tracking-wider uppercase shadow-2xs hover:bg-[#D89B05] transition-colors cursor-pointer flex items-center justify-center gap-1.5">
                  <span>GET A QUOTE</span>
                  <span>→</span>
                </button>
                <button className="w-full py-2 px-4 rounded-xl border border-[#0A2643]/30 text-[#0A2643] font-semibold text-xs hover:bg-[#F3F8FD] transition-colors cursor-pointer flex items-center justify-center gap-1.5">
                  <span>EXPLORE OUR SERVICES</span>
                  <span>→</span>
                </button>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">High-contrast industrial gold and navy action triggers.</p>
            </div>

            {/* 4. Reusable Systems */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Reusable Systems</span>
              <ul className="text-xs text-zinc-600 space-y-1.5 font-medium">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2D87D9]" />
                  <span>Heavy Fleet Specs Table</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2D87D9]" />
                  <span>Interactive Filter Chips</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2D87D9]" />
                  <span>Service Capability Cards</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2D87D9]" />
                  <span>Direct RFQ Lead Form Modal</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. KEY SCREENS & PRODUCT EXPERIENCE (Only Screen Titles - No Sub-texts)
            ========================================================================= */}
        <section id="key-screens" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Key Screens & Product Experience
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Three core views designed to balance enterprise credibility with fast equipment discovery and quote capture.
            </p>
          </div>

          {/* 3 Core Desktop Screens in 3-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {desktopScreens.map((screen) => (
              <div key={screen.id} className="space-y-3 group">
                
                {/* Desktop Browser Frame */}
                <div 
                  onClick={() => setActiveModalScreen(screen)}
                  className="rounded-2xl border border-zinc-200/90 overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group-hover:border-zinc-400"
                >
                  {/* Browser Chrome Header */}
                  <div className="bg-zinc-100/90 px-4 py-2.5 border-b border-zinc-200/80 flex items-center justify-between text-xs select-none">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block" />
                    </div>
                    <div className="px-2.5 py-0.5 rounded-md bg-white border border-zinc-200/80 text-[10px] text-zinc-500 font-mono flex items-center gap-1.5 shadow-2xs">
                      <Lock className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                      <span className="truncate max-w-[140px]">{screen.url}</span>
                    </div>
                    <div className="flex items-center text-zinc-400 group-hover:text-amber-600 transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Browser Viewport with Authentic Screen */}
                  <div className="relative overflow-hidden bg-zinc-50 aspect-video flex items-center justify-center">
                    <img 
                      src={screen.image} 
                      alt={screen.title} 
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" 
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Screen Title Only (No Sub-texts / Pills) */}
                <div className="pt-1">
                  <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">{screen.title}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Mobile Responsiveness Showcase */}
          <div className="rounded-2xl border border-blue-100/80 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F3F8FD] p-6 sm:p-8 lg:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Photorealistic Smartphone Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div 
                  onClick={() => setActiveModalScreen({ 
                    id: 'mobile', 
                    title: 'Mobile Responsive Experience', 
                    url: 'mkskab.com (Mobile View)', 
                    image: '/assets/case-studies/mkskab/screen-mobile.webp' 
                  })}
                  className="relative w-full max-w-[280px] sm:max-w-[305px] rounded-[44px] p-3.5 bg-zinc-950 shadow-2xl ring-1 ring-zinc-700/50 cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
                >
                  {/* Dynamic Island Pill */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20 flex items-center justify-between px-2.5 shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-950/60" />
                  </div>

                  {/* Phone Screen Container */}
                  <div className="relative rounded-[32px] overflow-hidden bg-white border border-zinc-800 shadow-inner">
                    <img 
                      src="/assets/case-studies/mkskab/screen-mobile.webp" 
                      alt="MK SKAB Mobile Responsive Screen" 
                      className="w-full h-auto object-cover object-top block transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    
                    {/* Hover Zoom Hint */}
                    <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 shadow-lg">
                        <ZoomIn className="w-3.5 h-3.5 text-[#F9B706]" />
                        <span>Click to expand</span>
                      </span>
                    </div>
                  </div>

                  {/* Bottom Home Indicator Bar */}
                  <div className="w-24 h-1 bg-zinc-600 rounded-full mx-auto mt-2.5 mb-0.5" />
                </div>
              </div>

              {/* Right Column: Mobile UX Breakdown & Decisions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C6] text-[#0A2643] text-xs font-bold tracking-wide border border-[#FEE685]">
                    <Smartphone className="w-3.5 h-3.5 text-[#D89B05]" />
                    <span>Adaptive Mobile UX</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    Mobile Responsiveness & On-the-Go Access
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    Over 62% of field inquiries and site machinery checks originate from mobile viewports on construction job sites. The interface dynamically reflows, bringing instant machinery specifications, emergency equipment requests, and WhatsApp operations hotlines within single-thumb reach.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5 shadow-2xs">
                    <span className="font-bold text-zinc-900 text-sm block">Outdoor Contrast</span>
                    <p className="text-xs text-zinc-600">High-contrast dark navy & gold action buttons readable under harsh desert sun conditions.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5 shadow-2xs">
                    <span className="font-bold text-zinc-900 text-sm block">1-Tap Operations Hotline</span>
                    <p className="text-xs text-zinc-600">Immediate WhatsApp routing to regional Riyadh equipment dispatchers for urgent machinery rentals.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            9. KEY IMPROVEMENTS & OUTCOMES (4 Cards Matching CEK & Tutoz)
            ========================================================================= */}
        <section id="outcomes" className="space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
              Key Improvements & Outcomes
            </span>
            <p className="text-sm sm:text-base text-zinc-700 font-semibold">
              Measurable interaction and commercial conversion enhancements delivered across the platform
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Item 1: Clear Navigation */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Compass className="w-5 h-5 text-emerald-700" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Established Credibility</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Transformed an offline-heavy company into an authoritative digital player across Saudi infrastructure.
              </p>
            </div>

            {/* Item 2: Reduced Cognitive Friction */}
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Zap className="w-5 h-5 text-amber-700" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Clear Equipment Visibility</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Procurement teams can instantly verify machinery specifications, reducing back-and-forth inquiry calls.
              </p>
            </div>

            {/* Item 3: Frictionless RFQ */}
            <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-blue-700" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Frictionless RFQ</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Direct RFQ lead capture paired with immediate WhatsApp communication for time-sensitive site needs.
              </p>
            </div>

            {/* Item 4: Consistency Across Screens */}
            <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-700" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Commercial Velocity</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                High-intent inquiries routed with pre-filled machine details, slashing quote turnaround from 48h to under 4 hours.
              </p>
            </div>
          </div>
        </section>

        <CaseStudyAdditionalTopics projectId="mkskab" />

        {/* =========================================================================
            10. RETROSPECTIVE & KEY TAKEAWAYS (Mountain Flag + Card with Sparkle Doodle)
            ========================================================================= */}
        <section id="retrospective" className="space-y-8 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Mountain Summit + Next Project Button (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                  Retrospective
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  What this project reinforces about industrial B2B digital transformation.
                </p>
              </div>

              {/* Mountain Summit with Flag Illustration */}
              <div className="py-2 select-none">
                <img loading="lazy" decoding="async" 
                  src="/assets/case-studies/cek/mountain-flag.webp" 
                  alt="Mountain summit with flag" 
                  className="w-24 sm:w-28 h-auto object-contain select-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onNextProject}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>Next Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Key Takeaways Card (8 cols) */}
            <div className="lg:col-span-8 bg-[#F0F4F8] rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-200/80 shadow-xs space-y-6 relative">
              {/* Little sparkle doodle on top-right */}
              <div className="absolute top-5 right-6 text-zinc-400 select-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M12 4v4" />
                  <path d="M6 7l3 3" />
                  <path d="M18 7l-3 3" />
                </svg>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-zinc-950">
                  Engineering trust through clarity and operational proof.
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Industrial buyers evaluate capability and safety certifications before aesthetics.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Dense technical specs need breathing room, structured tables, and fast filtering.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Fast-track channels like WhatsApp outcompete complex multi-step enquiry forms for urgent site needs.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>A successful B2B platform serves both on-site field engineers and corporate C-level procurement directors.</span>
                </li>
              </ul>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-3 border-t border-slate-200/80 font-normal italic">
                "A successful B2B industrial website doesn't just show equipment—it proves operational capability, makes request-for-quote effortless, and stands up to rigorous enterprise tender evaluation."
              </p>
            </div>

          </div>
        </section>

      </div>

      {/* Lightbox Modal for Full-Resolution Screen Inspection */}
      {activeModalScreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 transition-all"
          onClick={() => setActiveModalScreen(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-zinc-700/30 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-zinc-100 px-4 sm:px-6 py-3.5 border-b border-zinc-200 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-zinc-950">{activeModalScreen.title}</h4>
                <p className="text-xs text-zinc-500 font-mono">{activeModalScreen.url}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalScreen(null)}
                className="w-7 h-7 rounded-full bg-zinc-200 hover:bg-zinc-300 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body: High-Res Screenshot or Preview */}
            <div className="overflow-auto flex-1 bg-zinc-950/5 p-4 sm:p-6 flex items-center justify-center">
              {activeModalScreen.image ? (
                <img 
                  src={activeModalScreen.image} 
                  alt={activeModalScreen.title} 
                  className="max-h-[76vh] w-auto max-w-full object-contain rounded-2xl shadow-xl border border-zinc-200"
                />
              ) : (
                <div className="p-8 text-center space-y-2">
                  <Monitor className="w-12 h-12 text-[#2D87D9] mx-auto" />
                  <div className="text-sm font-bold text-zinc-900">{activeModalScreen.title}</div>
                  <div className="text-xs text-zinc-600 max-w-xs">{activeModalScreen.caption}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
