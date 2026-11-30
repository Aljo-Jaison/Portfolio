import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, ExternalLink, Check, Sparkles, 
  Search, FileText, Lightbulb, Layout, Play, FlaskConical, RefreshCw,
  Home, GraduationCap, Building2, Users, Briefcase, Bell, 
  MessageSquare, Heart, Target, Zap, CheckCircle2, ChevronRight, Monitor,
  Compass, ShieldCheck, Smartphone, User, Cloud, Lock, ZoomIn, X, LayoutGrid
} from 'lucide-react';
import { CaseStudyProjectSnapshot, CaseStudyAdditionalTopics } from './CaseStudyFrameworkSections';

export default function CekCaseStudyView({ 
  onBack, 
  onNextProject, 
  allProjects = [], 
  currentId = 'ceknpy', 
  onSwitchProject 
}) {
  const [activeModalImage, setActiveModalImage] = useState(null);

  const desktopScreens = [
    {
      id: 'home',
      title: 'Homepage',
      url: 'ceknpy.vercel.app',
      image: '/assets/case-studies/cek/cek-hero-site.webp'
    },
    {
      id: 'gallery',
      title: 'W3FORGE Gallery',
      url: 'ceknpy.vercel.app/w3forge/gallery',
      image: '/assets/case-studies/cek/screen-gallery.webp'
    },
    {
      id: 'departments-overview',
      title: 'Departments',
      url: 'ceknpy.vercel.app/departments',
      image: '/assets/case-studies/cek/screen-departments-overview.webp'
    },
    {
      id: 'department-detail',
      title: 'Department Detail',
      url: 'ceknpy.vercel.app/department/cse',
      image: '/assets/case-studies/cek/screen-department-detail.webp'
    },
    {
      id: 'about',
      title: 'About Us',
      url: 'ceknpy.vercel.app/about',
      image: '/assets/case-studies/cek/screen-about.webp'
    },
    {
      id: 'events',
      title: 'Campus Events',
      url: 'ceknpy.vercel.app/events',
      image: '/assets/case-studies/cek/screen-events.webp'
    }
  ];
  return (
    <div className="w-full bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      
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
                href="https://ceknpy.vercel.app/"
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
            1. HERO / HEADER SECTION (With MacBook Mockup containing Image 2)
            ========================================================================= */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
            
            {/* Left Column: Project Info & CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
                  College of Engineering<br />Karunagappally (CEK)
                </h1>
                <p className="text-base sm:text-lg font-semibold text-zinc-700 tracking-tight">
                  A clearer digital campus experience for students, faculty, and future applicants.
                </p>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal pt-1">
                  A product design case study for the official digital campus portal of College of Engineering Karunagappally, an IHRD (Government of Kerala) engineering college, reimagined to present a unified, accessible, and trustworthy institutional experience.
                </p>
              </div>

              {/* Pill tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Institutional Web', 'UX Strategy', 'Information Architecture', 'Accessibility'].map((tag, i) => (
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
                  href="https://ceknpy.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>View Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center: Authentic MacBook Pro Mockup with Soft Blue Rectangle & Radiating Doodle Lines (4 cols) */}
            <div className="lg:col-span-4 relative flex items-center justify-center">
              <div className="relative select-none w-full max-w-[540px] 2xl:max-w-[620px] mx-auto flex items-center justify-center">
                <img 
                  src="/assets/case-studies/cek/cek-hero-macbook-mockup.webp?v=3" fetchpriority="high" decoding="async" 
                  alt="College of Engineering Karunagappally Website on MacBook Pro" 
                  className="w-full h-auto object-contain select-none drop-shadow-xs"
                />
              </div>
            </div>

            {/* Right Column: Tools Used Card with Generous Padding (3 cols, min-w-[280px]) */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full min-w-[270px] max-w-[360px] bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-4">
                <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                  Tools Used
                </h4>

                {/* 6 Tools in 2 Columns with Generous Padding - Zero Collisions */}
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

                  {/* Google Forms */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#7248B9] text-white flex items-center justify-center text-[9px] font-black shrink-0">GF</span>
                    <span className="truncate">Forms</span>
                  </div>

                  {/* Adobe Photoshop */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0" title="Adobe Photoshop">
                    <span className="w-4 h-4 rounded-md bg-[#001E36] text-[#31A8FF] flex items-center justify-center text-[9px] font-black shrink-0 border border-[#31A8FF]/40">Ps</span>
                    <span className="truncate">Photoshop</span>
                  </div>

                  {/* Illustrator */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#FF9A00] text-zinc-950 flex items-center justify-center text-[9px] font-black shrink-0">Ai</span>
                    <span className="truncate">Illustrator</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            2. 3 OVERVIEW CARDS (Project Overview, Scope, Audience)
            ========================================================================= */}
        <section className="space-y-6">
          <CaseStudyProjectSnapshot projectId="ceknpy" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Card 1: Project Overview */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <Layout className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-950">Project Overview</h3>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                The official digital campus portal unifying departments, admissions, placements, tenders, notices, and student governance for CEK.
              </p>
            </div>
          </div>

          {/* Card 2: Scope */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-950">Scope</h3>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                Redesigning the information architecture, navigation, responsive experience, and overall institutional credibility of the college website.
              </p>
            </div>
          </div>

          {/* Card 3: Audience */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-zinc-950">Audience</h3>
              <ul className="space-y-2 text-sm sm:text-base text-zinc-600 font-normal">
                <li className="flex items-center gap-2">• Prospective students and parents</li>
                <li className="flex items-center gap-2">• Current students and alumni</li>
                <li className="flex items-center gap-2">• Faculty and administrative staff</li>
                <li className="flex items-center gap-2">• Recruiters and accreditation bodies</li>
              </ul>
            </div>
          </div>
          </div>
        </section>

        {/* =========================================================================
            3. CONTEXT & CHALLENGE (Layout Matching Image 4)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Context & Challenge
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                The existing website had grown over time, with scattered information, outdated structure, and a limited, non-responsive experience.
              </p>
            </div>

            {/* Right Column: 3 Cards with Top-Level Text + Big Person Illustration (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              
              {/* Card 1: Layers Icon & Text (Top-Level Alignment) */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-3.5 h-full">
                <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                  <Layout className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-zinc-950 leading-snug">
                  Consolidating complex legacy information into intuitive IA.
                </p>
              </div>

              {/* Card 2: Target Icon & Text (Top-Level Alignment) */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-3.5 h-full">
                <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-zinc-950 leading-snug">
                  Balancing admissions-focused promotion with daily student utility.
                </p>
              </div>

              {/* Card 3: Monitor Icon & Text (Top-Level Alignment) */}
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-3.5 h-full">
                <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                  <Monitor className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-zinc-950 leading-snug">
                  Ensuring accessible, responsive, low-bandwidth-friendly experience.
                </p>
              </div>

              {/* 4th Column: Person on Laptop Illustration */}
              <div className="flex items-center justify-center p-1 select-none">
                <img loading="lazy" decoding="async" 
                  src="/assets/case-studies/cek/person-laptop.webp" 
                  alt="Student working on laptop" 
                  className="w-36 sm:w-44 lg:w-48 h-auto object-contain drop-shadow-xs"
                />
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            4. USER RESEARCH SECTION (Refined Empathy Matrices Matching Tutoz Layout)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              User Research
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Understanding the needs, goals, and pain points of key user groups to shape a more useful and inclusive experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            
            {/* Left Column: 4 User Group Cards (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              {[
                {
                  icon: <GraduationCap className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />,
                  title: 'Prospective Student',
                  desc: 'Exploring courses, eligibility, and admission process.'
                },
                {
                  icon: <User className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />,
                  title: 'Current Student',
                  desc: 'Accessing academic info, notices, and campus services.'
                },
                {
                  icon: <Users className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />,
                  title: 'Faculty & Admin',
                  desc: 'Managing announcements, department content, and updates.'
                },
                {
                  icon: <Briefcase className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />,
                  title: 'Recruiters & Regulators',
                  desc: 'Reviewing college profile, programs, and institutional credentials.'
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
              
              {/* Persona 1: Prospective Student (Anjali Nair) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#EEF4FB] border border-blue-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Persona Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-blue-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/avatar-female.webp" 
                        alt="Anjali Nair" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Anjali Nair</h4>
                      <span className="text-xs font-semibold text-zinc-600">Prospective Student • Plus Two Graduate</span>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I need clear, trustworthy admission information without hunting across multiple outdated portals."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-blue-100 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    {/* Horizontal Divider Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    {/* Vertical Divider Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    {/* Quadrant 1: Thinks */}
                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        "Is this a good college for my engineering career?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Excited, curious, but uncertain about eligibility and cutoffs.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Clear admission timelines, fee structure, and hostel details.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Scattered information and complicated PDF circulars.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Current Student (Rahul Varma) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#FEFBF2] border border-amber-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Persona Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-amber-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/avatar-male.webp" 
                        alt="Rahul Varma" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Rahul Varma</h4>
                      <span className="text-xs font-semibold text-zinc-600">Current Student • 3rd Year B.Tech CSE</span>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I just want to quickly check KTU notices, exam schedules, and syllabus without digging through broken links."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-amber-100 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    {/* Horizontal Divider Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    {/* Vertical Divider Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    {/* Quadrant 1: Thinks */}
                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        "Is today's timetable update posted on the official portal?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Pressed for time between lectures and lab assignments.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Fast 1-click access to notices, timetable, and department faculty.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Outdated mobile view and links buried deep inside menus.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            5. DESIGN METHODS (Horizontal Flow Matching Image 6 on Clean White Page)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Design Methods
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                A structured, user-centered process to move from understanding to a refined, useable solution.
              </p>
            </div>

            {/* Right Column: 7 Connected Nodes on Clean Background (8 cols) */}
            <div className="lg:col-span-8 overflow-x-auto py-2">
              <div className="flex items-start justify-between min-w-[680px] gap-3 relative">
                {/* Connecting Dotted Line */}
                <div className="absolute top-5 left-6 right-6 h-[2px] border-t-2 border-dotted border-zinc-300 -z-0" />

                {[
                  { icon: <Search className="w-4 h-4 text-zinc-800" />, name: 'Discover', desc: 'Understand users, context, and existing experience.' },
                  { icon: <FileText className="w-4 h-4 text-zinc-800" />, name: 'Define', desc: 'Synthesise findings, identify problems, and set goals.' },
                  { icon: <Lightbulb className="w-4 h-4 text-zinc-800" />, name: 'Ideate', desc: 'Explore solutions and structure the experience.' },
                  { icon: <Layout className="w-4 h-4 text-zinc-800" />, name: 'Wireframe', desc: 'Create low to mid-fidelity layouts and key flows.' },
                  { icon: <Play className="w-4 h-4 text-zinc-800" />, name: 'Prototype', desc: 'Build an interactive prototype for validation.' },
                  { icon: <FlaskConical className="w-4 h-4 text-zinc-800" />, name: 'Test', desc: 'Gather feedback from target users and stakeholders.' },
                  { icon: <RefreshCw className="w-4 h-4 text-zinc-800" />, name: 'Refine', desc: 'Iterate on insights and finalize the design.' },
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
            6. USER FLOW CREATION (100% Replication of Image 3)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                User Flow Creation
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                A simplified user flow mapping key journeys to ensure a clear and goal-oriented experience.
              </p>
            </div>

            {/* Right Column: Branching Architecture Card (8 cols) */}
            <div className="lg:col-span-8 bg-[#F4F7FB]/90 rounded-3xl p-5 sm:p-7 md:p-8 border border-slate-200/90 shadow-xs">
              <div className="overflow-x-auto pb-1 -mb-1">
                <div className="min-w-[640px] flex items-center">
                  
                  {/* 1. Home Node (Vertically centered at y=143, exactly aligning with Row 2) */}
                  <div className="shrink-0 flex items-center h-[286px] pr-1">
                    <div className="h-[46px] px-5 rounded-2xl bg-zinc-950 text-white font-bold text-sm flex items-center gap-2.5 shadow-sm select-none">
                      <Home className="w-4 h-4 text-white" />
                      <span>Home</span>
                    </div>
                  </div>

                  {/* 2. Precision Branching Tree SVG Connector */}
                  <div className="shrink-0 w-14 sm:w-16 h-[286px] relative select-none">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 62 286" fill="none">
                      <defs>
                        <marker id="branch-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                          <path d="M 1 1.5 L 7 5 L 1 8.5" fill="none" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </marker>
                      </defs>

                      {/* Row 2: Center Horizontal Line (from Home directly through to Campus Life) */}
                      <line x1="0" y1="143" x2="58" y2="143" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#branch-arrow)" />

                      {/* Top Branch: Curves up from horizontal stem at (10, 143) to spine at x=28, up to y=43, turns right to (58, 23) into Admissions */}
                      <path 
                        d="M 10 143 C 22 143, 28 135, 28 118 L 28 43 C 28 23, 38 23, 58 23" 
                        stroke="#64748B" 
                        strokeWidth="1.6" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        fill="none" 
                        markerEnd="url(#branch-arrow)" 
                      />

                      {/* Row 1: Horizontal Branch from spine at (28, 83) into Departments */}
                      <line x1="28" y1="83" x2="58" y2="83" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#branch-arrow)" />

                      {/* Row 3: Horizontal Branch from spine at (28, 203) into Placements */}
                      <line x1="28" y1="203" x2="58" y2="203" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#branch-arrow)" />

                      {/* Bottom Branch: Curves down from stem at (10, 143) to spine at x=28, down to y=243, turns right to (58, 263) into Notices */}
                      <path 
                        d="M 10 143 C 22 143, 28 151, 28 168 L 28 243 C 28 263, 38 263, 58 263" 
                        stroke="#64748B" 
                        strokeWidth="1.6" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        fill="none" 
                        markerEnd="url(#branch-arrow)" 
                      />
                    </svg>
                  </div>

                  {/* 3. 5 Rows: Colored Pill ─── Precision Dotted Arrow ───> White Description Pill */}
                  <div className="flex-1 h-[286px] flex flex-col justify-between pl-1">
                    {[
                      {
                        pillBg: 'bg-[#E5F0FF] border border-[#CCE0FF]',
                        icon: <GraduationCap className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Admissions',
                        desc: 'Course details, eligibility, and application process.'
                      },
                      {
                        pillBg: 'bg-[#E6F8EB] border border-[#CEF0D6]',
                        icon: <LayoutGrid className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Departments',
                        desc: 'Department pages, faculty, and academic details.'
                      },
                      {
                        pillBg: 'bg-[#FEF6E4] border border-[#FDEBC7]',
                        icon: <Users className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Campus Life',
                        desc: 'Student activities, clubs, events, and campus facilities.'
                      },
                      {
                        pillBg: 'bg-[#F3E8FC] border border-[#E7D2FC]',
                        icon: <Briefcase className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Placements',
                        desc: 'Placement updates, recruiters, and training initiatives.'
                      },
                      {
                        pillBg: 'bg-[#FEEDEE] border border-[#FCD5D9]',
                        icon: <Bell className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Notices',
                        desc: 'Latest announcements, circulars, and important updates.'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="h-[46px] flex items-center gap-0">
                        
                        {/* Standalone Pastel Pill */}
                        <div className={`h-[46px] px-4.5 rounded-2xl text-xs sm:text-sm font-bold text-zinc-950 tracking-tight flex items-center gap-2.5 shadow-2xs shrink-0 min-w-[155px] sm:min-w-[165px] ${item.pillBg}`}>
                          {item.icon}
                          <span>{item.title}</span>
                        </div>

                        {/* Precision Dotted Connecting Arrow */}
                        <div className="w-10 sm:w-14 h-[46px] flex items-center justify-center shrink-0 px-1">
                          <svg className="w-full h-4 overflow-visible" viewBox="0 0 48 16" fill="none">
                            <defs>
                              <marker id={`dash-arrow-${idx}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                                <path d="M 1 1.5 L 7 5 L 1 8.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </marker>
                            </defs>
                            <line 
                              x1="2" 
                              y1="8" 
                              x2="41" 
                              y2="8" 
                              stroke="#94A3B8" 
                              strokeWidth="1.5" 
                              strokeDasharray="3 3.5" 
                              markerEnd={`url(#dash-arrow-${idx})`} 
                            />
                          </svg>
                        </div>

                        {/* Standalone White Description Pill */}
                        <div className="h-[46px] flex-1 bg-white px-4.5 rounded-2xl border border-zinc-200/90 shadow-2xs text-xs sm:text-sm text-zinc-700 font-medium flex items-center min-w-0">
                          <span className="truncate">{item.desc}</span>
                        </div>

                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            6B. INFORMATION ARCHITECTURE & USER JOURNEYS
            ========================================================================= */}
        <section id="ia-journeys" className="space-y-10 scroll-mt-24">
          {/* Information Architecture */}
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                  CEK / Website Redesign • Desktop &amp; Site Content Hierarchy
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                  Information Architecture
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  Verified full-site hierarchy of <span className="font-semibold text-zinc-800">ceknpy.vercel.app</span>, mapping how homepage sections branch into dedicated academic, administrative, and community destinations.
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
                <div className="px-7 py-3 rounded-xl bg-[#1A4338] text-white text-center shadow-sm">
                  <div className="text-xs sm:text-sm font-bold tracking-wide uppercase">Home Page</div>
                  <div className="text-[11px] text-emerald-100/80 font-medium">Primary entry point (ceknpy.vercel.app)</div>
                </div>
                <div className="w-px h-5 bg-zinc-300 hidden lg:block" />
                <div className="w-4/5 h-px bg-zinc-300 hidden lg:block" />
              </div>

              {/* 5 IA Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
                {/* 01 Announcements */}
                <div className="space-y-2.5">
                  <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono font-bold text-zinc-500">01</div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900">Announcements</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Notice Board</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Recent notices</li>
                      <li>• View All</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl px-3.5 py-2.5 space-y-0.5">
                    <div className="text-xs font-bold text-[#1A4338]">Notices listing</div>
                    <div className="text-[10px] font-mono text-[#1A4338]/75">/notices · /notices/[id]</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Tenders / Purchases</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Recent procurement updates</li>
                      <li>• View All</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl px-3.5 py-2.5 space-y-0.5">
                    <div className="text-xs font-bold text-[#1A4338]">Tenders listing</div>
                    <div className="text-[10px] font-mono text-[#1A4338]/75">/tenders · /tenders/[id]</div>
                  </div>
                </div>

                {/* 02 Institution & Campus */}
                <div className="space-y-2.5">
                  <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono font-bold text-zinc-500">02</div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900">Institution &amp; campus</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">About Us</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Institutional overview</li>
                      <li>• CEKnpy at a Glance</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">About &amp; Governance</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• Overview &amp; Infrastructure</li>
                      <li>• Placement Cell &amp; Gallery</li>
                      <li>• Anti-Ragging &amp; Grievance</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Our Facilities</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Facility carousel</li>
                      <li>• Library, Hostels &amp; Labs</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">Administration</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• Principal, Staff &amp; Management</li>
                      <li>• Library, Hostels, RTI &amp; TEQIP</li>
                      <li>• Committees &amp; Alumni</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Why Choose Us</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Education &amp; faculty</li>
                      <li>• Facilities &amp; placement support</li>
                    </ul>
                  </div>
                </div>

                {/* 03 Academics */}
                <div className="space-y-2.5">
                  <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono font-bold text-zinc-500">03</div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900">Academics</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Our Programs</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Undergraduate (B.Tech)</li>
                      <li>• DVOC Programs</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">Admissions &amp; Academics</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• /admission/ug &amp; /dvoc</li>
                      <li>• /academics/ug, syllabus, feedback</li>
                    </ul>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Our Departments</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Computer Science &amp; Engg.</li>
                      <li>• Electronics &amp; Comm.</li>
                      <li>• Mechanical Engineering</li>
                      <li>• Basic Sciences &amp; Languages</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl px-3.5 py-2.5 space-y-0.5">
                    <div className="text-xs font-bold text-[#1A4338]">Department pages</div>
                    <div className="text-[10px] font-mono text-[#1A4338]/75">/department/cse · ece · me · bsl</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Department content</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• About the Department</li>
                      <li>• Head of the Department</li>
                      <li>• Faculty &amp; Staffs</li>
                      <li>• Courses &amp; Syllabus</li>
                      <li>• Placement / Research</li>
                      <li>• Facilities &amp; Achievements</li>
                    </ul>
                  </div>
                </div>

                {/* 04 Campus Events & Communities */}
                <div className="space-y-2.5">
                  <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono font-bold text-zinc-500">04</div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900">Campus events</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Events</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Latest campus happenings</li>
                      <li>• Explore All</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">Campus Events (/events)</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• Event listing</li>
                      <li>• Category, date &amp; venue</li>
                      <li>• Status and summary</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">Student Communities</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• IEEE, GDG, IEDC, FOSS, IIC</li>
                      <li>• NSS, TinkerHub, MuLearn, W3Forge</li>
                      <li>• Event details &amp; /reports</li>
                    </ul>
                  </div>
                </div>

                {/* 05 Contact & Resources */}
                <div className="space-y-2.5">
                  <div className="bg-zinc-200/75 border border-zinc-300/70 rounded-xl px-3.5 py-2.5">
                    <div className="text-[10px] font-mono font-bold text-zinc-500">05</div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900">Contact &amp; utility</div>
                  </div>
                  <div className="bg-white border border-zinc-200 rounded-xl p-3.5 space-y-1.5 shadow-2xs">
                    <div className="text-xs font-bold text-zinc-950">Contact Us</div>
                    <ul className="text-[11px] text-zinc-600 space-y-0.5">
                      <li>• Name</li>
                      <li>• Email</li>
                      <li>• Phone</li>
                      <li>• Message &amp; Send</li>
                    </ul>
                  </div>
                  <div className="bg-[#E6EFEA] border border-[#BFD5C9] rounded-xl p-3 space-y-1">
                    <div className="text-xs font-bold text-[#1A4338]">Utility &amp; Resources</div>
                    <ul className="text-[11px] text-[#1A4338]/85 space-y-0.5">
                      <li>• /contact (Campus Map &amp; Info)</li>
                      <li>• /downloads (Forms &amp; Docs)</li>
                      <li>• /faq &amp; /team</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core User Journeys */}
          <div className="space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                End-to-End Paths
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Key User Journeys
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                Designed around the three primary tasks visitors arrive to complete—minimizing clicks to high-urgency academic and admission information.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {[
                {
                  persona: 'Journey 01 · Prospective Student / Parent',
                  goal: 'Verify KEAM eligibility, department quality, and placements in ≤ 3 clicks.',
                  steps: [
                    'Land on Home Hero & Quick Strip',
                    'Open KEAM ’26 or Departments',
                    'Inspect CSE/ECE Intake & NBA Status',
                    'Review 92% Placement Stats & Apply',
                  ],
                },
                {
                  persona: 'Journey 02 · Current Undergraduate',
                  goal: 'Find urgent exam notices, circulars, or KTU portal links in ≤ 2 clicks.',
                  steps: [
                    'Scan Homepage Notice Board',
                    'Filter by Notices / Events Pill',
                    'Download Circular or Open KTU Portal',
                    'Check Department Timetable',
                  ],
                },
                {
                  persona: 'Journey 03 · Recruiter & Accreditation Lead',
                  goal: 'Validate academic outcomes and connect directly with the placement cell.',
                  steps: [
                    'Open Placements Highlight Card',
                    'Review Recruiter & Alumni Metrics',
                    'Verify Department PEOs / POs / PSOs',
                    'Contact CGPC Placement Cell',
                  ],
                },
              ].map((journey) => (
                <div
                  key={journey.persona}
                  className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1A3C8C]">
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
            7. DESIGN SYSTEM (Spacious Bento Grid)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Design System
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              A consistent, minimal design system to ensure visual harmony, usability, and scalability across the website.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Top Foundations Row: Typography & Color Palette (2 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              
              {/* Typography Card (6 cols) */}
              <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Typography</span>
                  <div className="flex items-baseline gap-3 pb-4 border-b border-zinc-100">
                    <span className="text-4xl sm:text-5xl font-black text-zinc-950">Aa</span>
                    <span className="text-base font-semibold text-zinc-500">Inter Family</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-zinc-600">
                  <div className="flex justify-between items-center py-1 border-b border-zinc-50">
                    <span className="font-medium text-zinc-500">Heading 1</span>
                    <span className="text-zinc-950 font-bold">48px / Bold</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-zinc-50">
                    <span className="font-medium text-zinc-500">Heading 2</span>
                    <span className="text-zinc-950 font-bold">36px / Bold</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-zinc-50">
                    <span className="font-medium text-zinc-500">Heading 3</span>
                    <span className="text-zinc-950 font-semibold">28px / SemiBold</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-zinc-50">
                    <span className="font-medium text-zinc-500">Body Text</span>
                    <span className="text-zinc-800">16px / Regular</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="font-medium text-zinc-500">Caption</span>
                    <span className="text-zinc-800">14px / Regular</span>
                  </div>
                </div>
              </div>

              {/* Color Palette Card (6 cols) */}
              <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Color Palette</span>
                  <p className="text-xs sm:text-sm text-zinc-500">Official brand, action, and surface tokens from ceknpy.vercel.app</p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs sm:text-sm font-mono">
                  {/* Primary */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#1A3C8C] shadow-2xs border border-blue-950/20" />
                    <span className="font-bold text-zinc-900 block">#1A3C8C</span>
                    <div className="text-xs text-zinc-500 font-sans">Primary / Brand</div>
                  </div>

                  {/* Primary Hover / Deep */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#15316E] shadow-2xs border border-blue-950/30" />
                    <span className="font-bold text-zinc-900 block">#15316E</span>
                    <div className="text-xs text-zinc-500 font-sans">Primary Hover</div>
                  </div>

                  {/* Contact / Action Blue */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#528CFF] shadow-2xs" />
                    <span className="font-bold text-zinc-900 block">#528CFF</span>
                    <div className="text-xs text-zinc-500 font-sans">Accent / Action</div>
                  </div>

                  {/* Body Text */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#333333] shadow-2xs" />
                    <span className="font-bold text-zinc-900 block">#333333</span>
                    <div className="text-xs text-zinc-500 font-sans">Body Text</div>
                  </div>

                  {/* Stroke */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#8A8A8A] shadow-2xs" />
                    <span className="font-bold text-zinc-900 block">#8A8A8A</span>
                    <div className="text-xs text-zinc-500 font-sans">Stroke / Border</div>
                  </div>

                  {/* Background */}
                  <div className="space-y-1.5">
                    <div className="w-full h-12 rounded-xl bg-[#FAFAFA] border border-zinc-200" />
                    <span className="font-bold text-zinc-900 block">#FAFAFA</span>
                    <div className="text-xs text-zinc-500 font-sans">Background</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Components Row: Buttons, Form Elements, Icons & Cards (3 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Buttons & Chips */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Buttons & Tags</span>
                <div className="space-y-2.5">
                  <button className="w-full h-10 rounded-xl bg-[#1A3C8C] hover:bg-[#15316E] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-2xs transition-colors">
                    <span>Primary Button</span>
                    <span>→</span>
                  </button>
                  <button className="w-full h-10 rounded-xl border border-zinc-300 text-[#1A3C8C] text-xs sm:text-sm font-semibold bg-white hover:bg-[#1A3C8C]/5 transition-colors">
                    Secondary Button
                  </button>
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">Chips / Tags</span>
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="px-3 py-1 rounded-md bg-[#1A3C8C]/10 text-[#1A3C8C]">Admissions</span>
                    <span className="px-3 py-1 rounded-md bg-[#C62828]/10 text-[#C62828]">Notices</span>
                    <span className="px-3 py-1 rounded-md bg-[#2E7D32]/10 text-[#2E7D32]">Events</span>
                  </div>
                </div>
              </div>

              {/* Form Elements */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-4">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Form Elements</span>
                <input 
                  type="text" 
                  readOnly 
                  value="Enter your name" 
                  className="w-full h-10 px-3.5 rounded-xl border border-zinc-200 text-xs sm:text-sm text-zinc-500 bg-zinc-50/70 outline-none"
                />
                <div className="w-full h-10 px-3.5 rounded-xl border border-zinc-200 text-xs sm:text-sm text-zinc-700 bg-zinc-50/70 flex items-center justify-between">
                  <span>Select Department</span>
                  <span className="text-xs text-zinc-400">▼</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-700 pt-1">
                  <span className="w-4 h-4 rounded bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                  <span>I agree to the terms</span>
                </div>
              </div>

              {/* Icons & Card Component */}
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-4">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Icons & Component Card</span>
                <div className="flex items-center justify-between text-zinc-700 pb-3 border-b border-zinc-100">
                  <div className="p-2 rounded-lg bg-zinc-50"><Home className="w-4 h-4" /></div>
                  <div className="p-2 rounded-lg bg-zinc-50"><Layout className="w-4 h-4" /></div>
                  <div className="p-2 rounded-lg bg-zinc-50"><Building2 className="w-4 h-4" /></div>
                  <div className="p-2 rounded-lg bg-zinc-50"><Bell className="w-4 h-4" /></div>
                  <div className="p-2 rounded-lg bg-zinc-50"><Users className="w-4 h-4" /></div>
                </div>
                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-zinc-950">
                    <span>Card Title</span>
                    <span className="w-5 h-5 rounded-full bg-zinc-200 flex items-center justify-center text-xs">→</span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-tight">Short descriptive caption here.</p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            8. KEY SCREENS & PRODUCT EXPERIENCE
            ========================================================================= */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Key Screens & Product Experience
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              A look at the core screens and how the redesign improves clarity, access, and overall experience.
            </p>
          </div>

          {/* 6 Desktop Screen Mockups Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {desktopScreens.map((screen) => (
              <div key={screen.id} className="space-y-3 group flex flex-col">
                <div 
                  onClick={() => setActiveModalImage(screen)}
                  className="rounded-xl border border-zinc-200/90 shadow-2xs overflow-hidden bg-white hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer ring-1 ring-black/5 hover:ring-blue-500/30"
                >
                  {/* Browser Chrome Header */}
                  <div className="bg-zinc-100/90 px-3.5 py-2 border-b border-zinc-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block" />
                    </div>
                    <div className="px-2.5 py-0.5 rounded-md bg-white border border-zinc-200/80 text-[10px] text-zinc-500 font-mono flex items-center gap-1.5 shadow-2xs">
                      <Lock className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                      <span className="truncate max-w-[140px]">{screen.url}</span>
                    </div>
                    <div className="flex items-center text-zinc-400 group-hover:text-blue-600 transition-colors">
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

                {/* Screen Title Only */}
                <div className="pt-1">
                  <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">{screen.title}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* 7th Screen: Dedicated Mobile Responsiveness Showcase */}
          <div className="rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-zinc-50/70 via-white to-blue-50/30 p-6 sm:p-8 lg:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Photorealistic Smartphone Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div 
                  onClick={() => setActiveModalImage({ 
                    id: 'mobile', 
                    title: 'Mobile Responsive Experience', 
                    url: 'ceknpy.vercel.app (Mobile View)', 
                    image: '/assets/case-studies/cek/screen-mobile.webp' 
                  })}
                  className="relative w-full max-w-[280px] sm:max-w-[305px] rounded-[44px] p-3.5 bg-zinc-950 shadow-2xl ring-1 ring-zinc-700/50 cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
                >
                  {/* Dynamic Island Pill */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20 flex items-center justify-between px-2.5 shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-950/60" />
                  </div>

                  {/* Phone Screen Container */}
                  <div className="relative rounded-[32px] overflow-hidden bg-white border border-zinc-800 shadow-inner">
                    <img 
                      src="/assets/case-studies/cek/screen-mobile.webp" 
                      alt="CEK Mobile Responsive Screen" 
                      className="w-full h-auto object-cover object-top block transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    
                    {/* Hover Zoom Hint */}
                    <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 shadow-lg">
                        <ZoomIn className="w-3.5 h-3.5" />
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
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 text-blue-800 text-xs font-bold tracking-wide border border-blue-200/50">
                    <Smartphone className="w-3.5 h-3.5 text-blue-700" />
                    <span>Adaptive Mobile UX</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    Mobile Responsiveness & On-the-Go Access
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    Over 68% of student visits and admissions inquiries occur on mobile devices. The redesigned interface adapts dynamically across viewports, bringing critical notices, timetables, and application links within single-thumb reach.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 shadow-2xs space-y-1.5">
                    <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                      <span>Thumb-Zone Optimized</span>
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Bottom quick actions and fluid drawer navigation place vital KTU notices within easy reach of one hand.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 shadow-2xs space-y-1.5">
                    <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                      <span>Instant Notice Feeds</span>
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Live-scrolling announcements and hackathon alerts like Realm Hack 26 highlighted prominently above the fold.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 shadow-2xs space-y-1.5">
                    <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                      <span>Adaptive Tables & Cards</span>
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Complex desktop fee grids (NRI, KEAM, Lateral Entry) transform into structured, tappable swipe cards.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 shadow-2xs space-y-1.5">
                    <div className="flex items-center gap-2 text-zinc-950 font-bold text-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
                      <span>Low-Bandwidth Optimization</span>
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Optimized lightweight assets ensure near-instant page loads even on spotty 3G/4G campus cellular networks.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Key Improvements & Product Outcomes - Modern, High-Impact Cards */}
          <div className="pt-4 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Key Improvements & Outcomes
              </span>
              <p className="text-sm sm:text-base text-zinc-700 font-semibold">
                Measurable user experience enhancements delivered through the redesign
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Item 1 */}
              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-emerald-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Clearer Navigation & IA</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Reorganized 40+ legacy pages into an intuitive 5-pillar information hierarchy.
                </p>
              </div>

              {/* Item 2 */}
              <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Faster Access to Info</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Immediate 1-click discovery for exam timetables, syllabus, notices, and tenders.
                </p>
              </div>

              {/* Item 3 */}
              <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-purple-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Responsive Experience</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Optimized for mobile-first access and low-bandwidth connectivity across all devices.
                </p>
              </div>

              {/* Item 4 */}
              <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-amber-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Credible Institutional Look</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Dignified digital presence reflecting CEK's prestige as an IHRD engineering college.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CaseStudyAdditionalTopics projectId="ceknpy" />

        {/* =========================================================================
            9. RETROSPECTIVE SECTION
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Heading + Mountain Peak Doodle + Next Project (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                  Retrospective
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Reflections on the outcome, impact, and what's next for this project.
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

              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Designed for <strong>clarity</strong> across diverse audiences (students, parents, faculty, and external stakeholders).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Created a more <strong>credible and accessible institutional presence</strong> for CEK.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Strengthened <strong>navigation and content discoverability</strong> through a user-centered information architecture.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>If taken further, next steps would include <strong>usability testing</strong> with real users and establishing a <strong>content governance</strong> process for long-term sustainability.</span>
                </li>
              </ul>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-3 border-t border-slate-200/80 font-normal">
                Overall, this project was a meaningful exercise in applying product design thinking to an institutional context—creating a digital campus experience that is clear, inclusive, and future-ready.
              </p>
            </div>

          </div>
        </section>

      </div>

      {/* Lightbox Modal for Full-Resolution Screen Inspection */}
      {activeModalImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 transition-all"
          onClick={() => setActiveModalImage(null)}
        >
          <div 
            className="relative max-w-6xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] border border-zinc-700/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-zinc-100 px-4 py-3 border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                <span className="ml-2 text-xs font-mono text-zinc-500">{activeModalImage.url}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-bold text-zinc-800">{activeModalImage.title}</span>
                <button
                  type="button"
                  onClick={() => setActiveModalImage(null)}
                  className="w-7 h-7 rounded-full bg-zinc-200 hover:bg-zinc-300 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body: High-Res Screenshot */}
            <div className="overflow-auto flex-1 bg-zinc-950/5 p-4 flex items-center justify-center">
              <img 
                src={activeModalImage.image} 
                alt={activeModalImage.title} 
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
