import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, ExternalLink, Check, Sparkles, 
  Search, FileText, Lightbulb, Layout, Play, FlaskConical, RefreshCw,
  Home, GraduationCap, Building2, Users, Briefcase, Bell, 
  MessageSquare, Heart, Target, Zap, CheckCircle2, ChevronRight, Monitor,
  Compass, ShieldCheck, Smartphone, User, Cloud, Lock, ZoomIn, X, LayoutGrid,
  Camera, Flame, Trophy, BookOpen, Layers, Award, Clock, HelpCircle,
  Brain, Send, ArrowUpRight
} from 'lucide-react';
import { CaseStudyProjectSnapshot, CaseStudyAdditionalTopics } from './CaseStudyFrameworkSections';

export default function TutozCaseStudyView({ 
  onBack, 
  onNextProject, 
  allProjects = [], 
  currentId = 'tutoz', 
  onSwitchProject 
}) {
  const [activeModalScreen, setActiveModalScreen] = useState(null);

  // Authentic Mobile Screens designed by user for Tutoz
  const mobileScreens = [
    {
      id: 'home',
      title: 'Home & Universal Search',
      subtitle: 'Voice, camera and instant doubt resolution launcher',
      image: '/assets/case-studies/tutoz/screen-home-search.webp'
    },
    {
      id: 'subjects',
      title: 'All Subjects Directory',
      subtitle: 'Modular curriculum pathways across STEM subjects',
      image: '/assets/case-studies/tutoz/screen-subjects.webp'
    },
    {
      id: 'chat',
      title: 'Mathematics AI Chat',
      subtitle: 'Socratic step-by-step guidance for complex derivations',
      image: '/assets/case-studies/tutoz/screen-math-chat.webp'
    },
    {
      id: 'leaderboard',
      title: 'Leaderboard & Gamification',
      subtitle: 'Peer rankings and weekly points to drive motivation',
      image: '/assets/case-studies/tutoz/screen-leaderboard.webp'
    }
  ];

  return (
    <div className="w-full bg-white text-zinc-900 font-sans selection:bg-[#0286B8] selection:text-white">
      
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
                href="https://tutoz.in/"
                target="_blank"
                rel="noreferrer"
                className="ml-2 hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#8EEAFF]/80 bg-[#EBFDFF]/80 text-xs sm:text-sm font-semibold text-[#062F46] hover:bg-[#CDF7FF] transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#0286B8]" />
              </a>
            </div>
          )}
        </div>

        {/* =========================================================================
            1. HERO / HEADER SECTION (Dual-Phone Mockup in Soft Lavender Container)
            ========================================================================= */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
            
            {/* Left Column: Project Info & CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-[1.1]">
                  Tutoz
                </h1>

                <p className="text-base sm:text-lg font-bold text-zinc-800 tracking-tight">
                  Making complex STEM learning feel a little less complicated.
                </p>

                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal pt-1">
                  A mobile learning app powered by AI to help competitive exam aspirants ask questions, understand every step, and keep learning at their own pace.
                </p>
              </div>

              {/* Pill Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Mobile App', 'AI Learning', 'Ed Strategy', 'Gamification'].map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-100/90 border border-zinc-200/80 text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://tutoz.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>Project Details</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center: Dual-Phone Mockup (4 cols) */}
            <div className="lg:col-span-4 relative flex items-center justify-center">
              <div className="relative select-none w-full max-w-[440px] 2xl:max-w-[500px] mx-auto flex items-center justify-center py-2">
                <img 
                  src="/assets/case-studies/tutoz/tutoz-hero-mockup.webp" fetchpriority="high" decoding="async" 
                  alt="Tutoz Mobile App Hero Mockup" 
                  className="w-full h-auto max-h-[420px] sm:max-h-[460px] xl:max-h-[500px] object-contain drop-shadow-2xl select-none transition-transform duration-300 hover:scale-[1.02]" 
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
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 38 57" fill="none">
                      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                    </svg>
                    <span>Figma</span>
                  </div>

                  {/* FigJam */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <span className="w-5 h-5 rounded-md bg-[#9747FF] text-white text-[10px] font-black flex items-center justify-center shrink-0">FJ</span>
                    <span>FigJam</span>
                  </div>

                  {/* Miro */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <span className="w-5 h-5 rounded-md bg-[#FFD02F] text-zinc-950 text-[10px] font-black flex items-center justify-center shrink-0">M</span>
                    <span>Miro</span>
                  </div>

                  {/* Adobe Illustrator */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <span className="w-5 h-5 rounded-md bg-[#330000] text-[#FF9A00] text-[10px] font-black flex items-center justify-center shrink-0">Ai</span>
                    <span>Illustrator</span>
                  </div>

                  {/* Adobe Photoshop */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <span className="w-5 h-5 rounded-md bg-[#001E36] text-[#31A8FF] text-[10px] font-black flex items-center justify-center shrink-0">Ps</span>
                    <span>Photoshop</span>
                  </div>

                  {/* Google Forms */}
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs">
                    <span className="w-5 h-5 rounded-md bg-[#7248B9] text-white text-[10px] font-black flex items-center justify-center shrink-0">GF</span>
                    <span>Forms</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            2. PROJECT OVERVIEW BENTO (3 Columns)
            ========================================================================= */}
        <section className="space-y-6">
          <CaseStudyProjectSnapshot projectId="tutoz" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Project Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <FileText className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Project Overview</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                An AI-powered STEM and competitive exam learning application for school students and aspirants preparing for JEE, NEET, and CAT.
              </p>
            </div>

            {/* Card 2: My Scope */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Compass className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">My Scope</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Developed screen and relevant logic, home dashboard, doubt resolution, notebooks, subject browsing, AI chat, and image/formula search experience.
              </p>
            </div>

            {/* Card 3: Who It's For */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Users className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Who It's For</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                High school students, exam aspirants, parents looking for learning support, and teachers focused on conceptual understanding.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CONTEXT & CHALLENGE (3 Horizontal Cards)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Context & Challenge
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Where existing study support falls short.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Clock className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Late-night doubt paralysis</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Getting stuck on a derivation often meant waiting for help or searching through unreliable forums.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Layers className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Cognitive overload</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Intricate equations and poorly structured explanations made mobile exploration difficult to follow.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Zap className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Answers without learning</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Generic AI tools often provided fast answers instead of helping students understand the reasoning.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. THE PRODUCT STRATEGY (NEW SECTION! 3 Cards)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              The Product Strategy
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Turning quick answers into deeper comprehension.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Smartphone className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Multimodal doubt entry</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Let students ask by typing, scanning a photo, or entering a mathematical equation.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <FileText className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Step-by-step guidance</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Break complex explanations into small, approachable stages with follow-up hints.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Lightbulb className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Learn, save, repeat</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Support revision with notebooks, subject navigation, and peer motivation through leaderboards.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. USER RESEARCH (Clean Outline Groups + 2 Persona Empathy Matrices)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              User Research
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Understanding how students seek help and how educators define meaningful learning.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            
            {/* Left Column: 4 User Groups with bare outline icons (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              {[
                { 
                  title: 'Exam Aspirants', 
                  desc: 'Studying for high-stakes exams.',
                  icon: <GraduationCap className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Educators & Mentors', 
                  desc: 'Focus on conceptual understanding.',
                  icon: <Brain className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Parents', 
                  desc: 'Seek visibility & support.',
                  icon: <Heart className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Independent Learners', 
                  desc: 'Value pace, revision and curiosity.',
                  icon: <BookOpen className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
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
              
              {/* Persona 1: Aarav Sharma (Soft Blue/Cyan Tint) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#EEF4FB] border border-blue-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Persona Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-blue-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/avatar-male.webp" 
                        alt="Aarav Sharma" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Aarav Sharma</h4>
                      <span className="text-xs font-semibold text-zinc-600">11th Grade • JEE Aspirant</span>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I need help with the missing step, not just the answer."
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
                        "Will this explanation help me solve similar problems?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Frustrated when stuck late at night.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Clear steps and instant support.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Generic formula lists and unfriendly math tools.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Dr. K. Menon (Soft Cream/Warm Tint) */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#FEFBF2] border border-amber-200/60 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Persona Header */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-amber-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/cek/person-laptop.webp" 
                        alt="Dr. K. Menon" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Dr. K. Menon</h4>
                      <span className="text-xs font-semibold text-zinc-600">Senior Academic Mentor</span>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "Students must understand the principle, not copy answers."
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
                        "Is the AI guiding students toward understanding?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Concerned about spoon-fed learning.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Clear concept flow and learning insights.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        AI tools that provide answers without reasoning steps.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            6. DESIGN METHODS (Horizontal Flow Matching CEK on Clean White Page)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Design Methods
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                From framing pain points to a more intentional mobile experience.
              </p>
            </div>

            {/* Right Column: 6 Connected Nodes on Clean Background (8 cols) */}
            <div className="lg:col-span-8 overflow-x-auto py-2">
              <div className="flex items-start justify-between min-w-[620px] gap-3 relative">
                {/* Connecting Dotted Line */}
                <div className="absolute top-5 left-6 right-6 h-[2px] border-t-2 border-dotted border-zinc-300 -z-0" />

                {[
                  { icon: <Search className="w-4 h-4 text-zinc-800" />, name: 'Discover', desc: 'Analyze user needs and pain points' },
                  { icon: <FileText className="w-4 h-4 text-zinc-800" />, name: 'Define', desc: 'Map goals for STEM learners' },
                  { icon: <Lightbulb className="w-4 h-4 text-zinc-800" />, name: 'Ideate', desc: 'Explore logical mobile concepts' },
                  { icon: <Layout className="w-4 h-4 text-zinc-800" />, name: 'Wireframe', desc: 'Structure the step-by-step layout' },
                  { icon: <Play className="w-4 h-4 text-zinc-800" />, name: 'Prototype', desc: 'Craft interactive mobile flow' },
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
            7. USER FLOW CREATION (Precision Branching Architecture Diagram)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Subtitle (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                User Flow Creation
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                Helping students reach the right level of support and keep discussions focused.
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
                        <marker id="tutoz-branch-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                          <path d="M 1 1.5 L 7 5 L 1 8.5" fill="none" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </marker>
                      </defs>

                      {/* Row 2: Center Horizontal Line (from Home directly through to Subjects) */}
                      <line x1="0" y1="143" x2="58" y2="143" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#tutoz-branch-arrow)" />

                      {/* Top Branch: Curves up from horizontal stem at (10, 143) to spine at x=28, up to y=43, turns right to (58, 23) into Image Search */}
                      <path 
                        d="M 10 143 C 22 143, 28 135, 28 118 L 28 43 C 28 23, 38 23, 58 23" 
                        stroke="#64748B" 
                        strokeWidth="1.6" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        fill="none" 
                        markerEnd="url(#tutoz-branch-arrow)" 
                      />

                      {/* Row 1: Horizontal Branch from spine at (28, 83) into AI Doubt Solver */}
                      <line x1="28" y1="83" x2="58" y2="83" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#tutoz-branch-arrow)" />

                      {/* Row 3: Horizontal Branch from spine at (28, 203) into Leaderboard */}
                      <line x1="28" y1="203" x2="58" y2="203" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" markerEnd="url(#tutoz-branch-arrow)" />

                      {/* Bottom Branch: Curves down from stem at (10, 143) to spine at x=28, down to y=243, turns right to (58, 263) into Smart Notebooks */}
                      <path 
                        d="M 10 143 C 22 143, 28 151, 28 168 L 28 243 C 28 263, 38 263, 58 263" 
                        stroke="#64748B" 
                        strokeWidth="1.6" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        fill="none" 
                        markerEnd="url(#tutoz-branch-arrow)" 
                      />
                    </svg>
                  </div>

                  {/* 3. 5 Rows: Colored Pill ─── Precision Dotted Arrow ───> White Description Pill */}
                  <div className="flex-1 h-[286px] flex flex-col justify-between pl-1">
                    {[
                      {
                        pillBg: 'bg-[#E5F0FF] border border-[#CCE0FF]',
                        icon: <Camera className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Image Search',
                        desc: 'Capture question -> AI analysis'
                      },
                      {
                        pillBg: 'bg-[#E6F8EB] border border-[#CEF0D6]',
                        icon: <MessageSquare className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'AI Doubt Solver',
                        desc: 'Type query -> Socratic explanation'
                      },
                      {
                        pillBg: 'bg-[#FEF6E4] border border-[#FDEBC7]',
                        icon: <BookOpen className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Subjects',
                        desc: 'Browse chapters and theory'
                      },
                      {
                        pillBg: 'bg-[#F3E8FC] border border-[#E7D2FC]',
                        icon: <Trophy className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Leaderboard',
                        desc: 'Access weekly topics and scores'
                      },
                      {
                        pillBg: 'bg-[#FEEDEE] border border-[#FCD5D9]',
                        icon: <FileText className="w-4 h-4 text-zinc-950 shrink-0" />,
                        title: 'Smart Notebooks',
                        desc: 'Review reading and progress'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="h-[46px] flex items-center gap-0">
                        
                        {/* Standalone Pastel Pill */}
                        <div className={`h-[46px] px-4.5 rounded-2xl text-xs sm:text-sm font-bold text-zinc-950 tracking-tight flex items-center gap-2.5 shadow-2xs shrink-0 min-w-[170px] sm:min-w-[180px] ${item.pillBg}`}>
                          {item.icon}
                          <span>{item.title}</span>
                        </div>

                        {/* Precision Dotted Connecting Arrow */}
                        <div className="w-10 sm:w-14 h-[46px] flex items-center justify-center shrink-0 px-1">
                          <svg className="w-full h-4 overflow-visible" viewBox="0 0 48 16" fill="none">
                            <defs>
                              <marker id={`tutoz-dash-arrow-${idx}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
                              markerEnd={`url(#tutoz-dash-arrow-${idx})`} 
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
            8. DESIGN SYSTEM (Official Brand Palette: Deep Cyan / Cerulean / Amber)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Design System
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              The official visual identity of Tutoz: built around mathematical clarity, high contrast, and accessible learning flow.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Top Foundations Row: Typography & Color Palette (2 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              
              {/* Typography Card (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-4 shadow-2xs">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                  Typography
                </span>

                <div className="flex items-baseline gap-4">
                  <span className="text-5xl sm:text-6xl font-black text-zinc-950 tracking-tight">Aa</span>
                  <div className="space-y-1">
                    <div className="text-base font-bold text-zinc-900">Poppins / Roboto</div>
                    <div className="text-xs text-zinc-500 font-medium">Regular (400), Medium (500), SemiBold (600), Bold (700)</div>
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-zinc-200/80 text-xs text-zinc-600 font-normal">
                  <p>Geometric title typography paired with robust, high-legibility body copy engineered for educational clarity.</p>
                </div>
              </div>

              {/* Color Palette Card (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                    Color Palette (tutoz.in)
                  </span>
                  <span className="text-xs font-semibold text-[#0A6C94] bg-[#EBFDFF] px-2 py-0.5 rounded-md border border-[#8EEAFF]/70">
                    Deep Cyan / Cerulean / Amber
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
                  {/* Swatch 1: Primary Cerulean */}
                  <div className="space-y-1.5">
                    <div className="h-14 sm:h-16 rounded-xl bg-[#0286B8] border border-[#0A6C94]/30 shadow-xs" />
                    <div>
                      <div className="text-xs font-bold text-zinc-950">Primary</div>
                      <div className="text-[10px] font-mono text-zinc-500">#0286B8</div>
                    </div>
                  </div>

                  {/* Swatch 2: Deep Ocean Cyan */}
                  <div className="space-y-1.5">
                    <div className="h-14 sm:h-16 rounded-xl bg-[#0A6C94] border border-[#062F46]/30 shadow-xs" />
                    <div>
                      <div className="text-xs font-bold text-zinc-950">Deep Brand</div>
                      <div className="text-[10px] font-mono text-zinc-500">#0A6C94</div>
                    </div>
                  </div>

                  {/* Swatch 3: Sky Accent */}
                  <div className="space-y-1.5">
                    <div className="h-14 sm:h-16 rounded-xl bg-[#1BC6F5] border border-[#0286B8]/30 shadow-xs" />
                    <div>
                      <div className="text-xs font-bold text-zinc-950">Sky Accent</div>
                      <div className="text-[10px] font-mono text-zinc-500">#1BC6F5</div>
                    </div>
                  </div>

                  {/* Swatch 4: Brand Gold */}
                  <div className="space-y-1.5">
                    <div className="h-14 sm:h-16 rounded-xl bg-[#F0B82D] border border-amber-500/30 shadow-xs" />
                    <div>
                      <div className="text-xs font-bold text-zinc-950">Brand Gold</div>
                      <div className="text-[10px] font-mono text-zinc-500">#F0B82D</div>
                    </div>
                  </div>

                  {/* Swatch 5: Ground Surface */}
                  <div className="space-y-1.5">
                    <div className="h-14 sm:h-16 rounded-xl bg-[#EBFDFF] border border-[#8EEAFF] shadow-xs" />
                    <div>
                      <div className="text-xs font-bold text-zinc-950">Ground Surface</div>
                      <div className="text-[10px] font-mono text-zinc-500">#EBFDFF</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Row: Buttons, Inputs & Core Icons (3 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Buttons */}
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3 shadow-2xs">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                  Buttons
                </span>
                <div className="space-y-2.5 pt-1">
                  <div className="w-full py-2.5 px-4 rounded-xl bg-[#0286B8] hover:bg-[#0A6C94] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors">
                    <span>Primary Action</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="w-full py-2 px-4 rounded-xl border border-zinc-300 text-zinc-800 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#EBFDFF] transition-colors">
                    <span>Secondary Action</span>
                    <ArrowRight className="w-3 h-3 text-zinc-500" />
                  </div>
                </div>
              </div>

              {/* Input Elements */}
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3 shadow-2xs">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                  Input Elements
                </span>
                <div className="pt-1 space-y-2">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-[#8EEAFF]/80 shadow-2xs text-xs text-zinc-500">
                    <span className="truncate">Search formula or doubt...</span>
                    <div className="flex items-center gap-1.5 text-[#0286B8]">
                      <Camera className="w-3.5 h-3.5" />
                      <Search className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="text-[11px] text-zinc-500 leading-tight">
                    Optimized for rapid one-thumb mathematical and camera queries.
                  </div>
                </div>
              </div>

              {/* Core Icons */}
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3 shadow-2xs">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                  Core Icons
                </span>
                <div className="flex items-center justify-between pt-2 px-2 text-zinc-800">
                  <Bell className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                  <BookOpen className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                  <Layers className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                  <Award className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                  <Sparkles className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                  <MessageSquare className="w-5 h-5 hover:text-[#0286B8] transition-colors" />
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            9. KEY SCREENS & PRODUCT EXPERIENCE (7 Mobile Device Frames)
            ========================================================================= */}
        <section id="key-screens" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Key Screens & Product Experience
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Core mobile screens designed to make learning less complicated.
            </p>
          </div>

          {/* 4 Authentic Mobile Device Mockups in 4-Column Showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {mobileScreens.map((screen) => (
              <div key={screen.id} className="space-y-3.5 group flex flex-col justify-between">
                
                {/* Smartphone Device Frame */}
                <div 
                  onClick={() => setActiveModalScreen(screen)}
                  className="relative rounded-[36px] sm:rounded-[42px] p-2.5 sm:p-3 bg-zinc-950 border border-zinc-800 shadow-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-[#0286B8]/60 flex flex-col aspect-[9/18.8] ring-1 ring-zinc-800/80"
                >
                  {/* Dynamic Island Pill */}
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-1.5 shrink-0 z-20" />

                  {/* Screen Content Mockup */}
                  <div className="flex-1 rounded-[24px] sm:rounded-[28px] overflow-hidden bg-white text-zinc-900 flex flex-col justify-between shadow-inner select-none relative">
                    <img 
                      src={screen.image} 
                      alt={screen.title} 
                      className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.01]" 
                      loading="lazy"
                    />

                    {/* Click zoom hint on hover */}
                    <div className="absolute inset-0 bg-[#0286B8]/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[24px]">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/80 text-white text-xs font-semibold backdrop-blur-xs flex items-center gap-1.5 shadow-lg">
                        <ZoomIn className="w-3.5 h-3.5 text-[#8EEAFF]" />
                        <span>Expand Screen</span>
                      </span>
                    </div>
                  </div>

                  {/* Home indicator bar */}
                  <div className="w-16 h-1 bg-zinc-600 rounded-full mx-auto mt-2 mb-0.5 shrink-0" />
                </div>

                {/* Title & Subtitle */}
                <div className="text-center pt-1 space-y-0.5">
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950 tracking-tight leading-tight">
                    {screen.title}
                  </h4>
                  <p className="text-xs text-zinc-500 leading-tight">
                    {screen.subtitle}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* Product Experience Focus - Modern High-Impact Cards Matching Key Improvements & Outcomes */}
          <div className="pt-4 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Product Experience Focus
              </span>
              <p className="text-sm sm:text-base text-zinc-700 font-semibold">
                Measurable interaction and learning experience enhancements delivered across the mobile app
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Item 1: Clear Navigation */}
              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-emerald-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Clear Navigation</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Intuitive thumb-friendly tabs placing home, notebooks, doubt chat, and camera scan within easy reach.
                </p>
              </div>

              {/* Item 2: Reduced Cognitive Friction */}
              <div className="p-5 rounded-2xl bg-[#EBFDFF] border border-[#8EEAFF]/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#CDF7FF] text-[#0A6C94] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[#0286B8]" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Reduced Cognitive Friction</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Intricate multi-step equations and concepts are broken down into digestible, approachable stages.
                </p>
              </div>

              {/* Item 3: Learning-First AI Interactions */}
              <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Learning-First AI</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Socratic tutoring guidance that explains reasoning and derivations rather than giving shallow answers.
                </p>
              </div>

              {/* Item 4: Consistency Across Screens */}
              <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2.5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-amber-700" />
                </div>
                <h5 className="text-sm sm:text-base font-bold text-zinc-950">Consistency Across Screens</h5>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Harmonized component states, typography scale, and color accents uniting all 7 core feature areas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CaseStudyAdditionalTopics projectId="tutoz" />

        {/* =========================================================================
            10. RETROSPECTIVE & KEY TAKEAWAYS (Matching CEK Style)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Heading + Mountain Peak Doodle + Next Project (4 cols) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                  Retrospective
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  What this project taught me about designing for learning.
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

            {/* Right Column: Key Learnings & Takeaways Card (8 cols) */}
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
                  Designing an answer isn't the same as designing understanding.
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Built a cohesive mobile experience across seven connected feature areas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Considered how students encounter complexity in equations, AI responses, and navigation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Balanced fast doubt resolution with a learning-first, guided experience.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Realized the importance of keeping education tools approachable, consistent, and trustworthy.</span>
                </li>
              </ul>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed pt-3 border-t border-slate-200/80 font-normal italic">
                "The strongest learning experience doesn't just remove the obstacle—it helps the student understand how to move past it."
              </p>
            </div>

          </div>
        </section>

      </div>

      {/* Lightbox Modal for Mobile Screens */}
      {activeModalScreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 transition-all"
          onClick={() => setActiveModalScreen(null)}
        >
          <div 
            className="relative max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-zinc-700/30 p-4 sm:p-5 space-y-3.5 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <div>
                <h4 className="text-base font-bold text-zinc-950">{activeModalScreen.title}</h4>
                <p className="text-xs text-zinc-500">{activeModalScreen.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalScreen(null)}
                className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-auto flex-1 bg-zinc-950/5 p-3 sm:p-4 rounded-2xl flex items-center justify-center">
              {activeModalScreen.image ? (
                <img 
                  src={activeModalScreen.image} 
                  alt={activeModalScreen.title} 
                  className="max-h-[74vh] w-auto max-w-full object-contain rounded-2xl shadow-xl border border-zinc-200"
                />
              ) : (
                <div className="text-center space-y-2 p-8">
                  <Smartphone className="w-10 h-10 text-[#0286B8] mx-auto" />
                  <div className="text-sm font-bold text-zinc-900">{activeModalScreen.title}</div>
                  <div className="text-xs text-zinc-600 max-w-xs">{activeModalScreen.subtitle}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
