import React, { useEffect, Suspense, lazy } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { caseStudies } from '../data/caseStudiesData';
import {
  ArrowLeft, ArrowRight, ExternalLink, CheckCircle2,
  Layers, Code2, ArrowUpRight
} from 'lucide-react';

const CaseStudyScreenMockup = lazy(() => import('../components/CaseStudyScreenMockups'));
const CekCaseStudyView = lazy(() => import('../components/case-studies/CekCaseStudyView'));
const TutozCaseStudyView = lazy(() => import('../components/case-studies/TutozCaseStudyView'));
const MkskabCaseStudyView = lazy(() => import('../components/case-studies/MkskabCaseStudyView'));
const ColumsproutCaseStudyView = lazy(() => import('../components/case-studies/ColumsproutCaseStudyView'));
const OneQuestionCaseStudyView = lazy(() => import('../components/case-studies/OneQuestionCaseStudyView'));

export default function CaseStudyPage() {
  const { selectedCaseStudy, navigate, openCaseStudy } = useNavigation();
  const currentId = selectedCaseStudy || 'ceknpy';
  const cs = caseStudies[currentId] || caseStudies.ceknpy;

  // Reset scroll position on project change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentId]);

  const allProjects = [
    { id: 'tutoz', title: 'Tutoz', category: 'EdTech AI' },
    { id: 'columsprout', title: 'Columsprout AI', category: 'SaaS eCommerce' },
    { id: 'onequestion', title: 'One Question', category: 'UX Audit & Redesign' },
    { id: 'ceknpy', title: 'CEK Portal', category: 'Institutional Web' },
    { id: 'mkskab', title: 'MK SKAB', category: 'Industrial & Fleet' },
  ];

  const nextProjectIndex = (allProjects.findIndex(p => p.id === currentId) + 1) % allProjects.length;
  const nextProject = allProjects[nextProjectIndex];

  return (
    <div className="w-full bg-white text-zinc-900 min-h-screen">
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center bg-white">
            <div className="w-6 h-6 rounded-full border-2 border-zinc-200 border-t-zinc-950 animate-spin" />
          </div>
        }
      >

        {/* If CEK, Tutoz, MK SKAB, or Columsprout project, render the bespoke case study view */}
        {currentId === 'ceknpy' ? (
          <CekCaseStudyView
            onBack={() => navigate('works')}
            onNextProject={() => openCaseStudy(nextProject.id)}
            allProjects={allProjects}
            currentId={currentId}
            onSwitchProject={openCaseStudy}
          />
        ) : currentId === 'tutoz' ? (
          <TutozCaseStudyView
            onBack={() => navigate('works')}
            onNextProject={() => openCaseStudy(nextProject.id)}
            allProjects={allProjects}
            currentId={currentId}
            onSwitchProject={openCaseStudy}
          />
        ) : currentId === 'mkskab' ? (
          <MkskabCaseStudyView
            onBack={() => navigate('works')}
            onNextProject={() => openCaseStudy(nextProject.id)}
            allProjects={allProjects}
            currentId={currentId}
            onSwitchProject={openCaseStudy}
          />
        ) : currentId === 'columsprout' ? (
          <ColumsproutCaseStudyView
            onBack={() => navigate('works')}
            onNextProject={() => openCaseStudy(nextProject.id)}
            allProjects={allProjects}
            currentId={currentId}
            onSwitchProject={openCaseStudy}
          />
        ) : currentId === 'onequestion' ? (
          <OneQuestionCaseStudyView
            onBack={() => navigate('works')}
            onNextProject={() => openCaseStudy(nextProject.id)}
            allProjects={allProjects}
            currentId={currentId}
            onSwitchProject={openCaseStudy}
          />
        ) : (
          <>
            {/* Top Sticky Header & Project Quick-Switcher for other case studies */}
            <nav className="sticky top-[57px] sm:top-[65px] z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 transition-all">
              <div className="site-container py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-3">

                {/* Back to Works & Breadcrumbs */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate('works')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-zinc-950 transition-colors p-1 -ml-1 rounded-lg hover:bg-zinc-100 cursor-pointer"
                    title="Return to Works"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Works</span>
                  </button>

                  <span className="text-zinc-300 hidden sm:inline">/</span>

                  <span className="text-xs font-semibold text-zinc-400 hidden sm:inline">
                    Case Study: <strong className="text-zinc-900">{cs.title}</strong>
                  </span>
                </div>

                {/* Quick Project Switcher Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                  {allProjects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => openCaseStudy(proj.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${currentId === proj.id
                          ? 'bg-zinc-950 text-white shadow-xs'
                          : 'bg-zinc-100 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/70'
                        }`}
                    >
                      {proj.title}
                    </button>
                  ))}

                  <a
                    href={cs.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 hidden md:inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-zinc-200 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-3 h-3 text-zinc-500" />
                  </a>
                </div>

              </div>
            </nav>

            {/* Hero / Cover Section with Soft Pastel Gradient */}
            <section className={`py-12 sm:py-16 md:py-24 bg-gradient-to-br ${cs.theme.bgGradient} border-b border-zinc-200/60 relative overflow-hidden`}>
              <div className="site-container relative z-10 space-y-6 sm:space-y-8">

                {/* Metadata Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${cs.theme.pillBg}`}>
                    {cs.category}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 border border-zinc-200 text-zinc-800 shadow-2xs">
                    Role: <strong>{cs.role}</strong>
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 border border-zinc-200 text-zinc-700 shadow-2xs">
                    {cs.timeline}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 border border-zinc-200 text-zinc-700 shadow-2xs">
                    {cs.platform}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-zinc-950 tracking-tight leading-[1.1]">
                    {cs.title}
                  </h1>
                  <p className="text-lg sm:text-xl font-bold text-zinc-700 tracking-tight">
                    {cs.subtitle}
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-xs font-semibold text-zinc-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{cs.collaboration}</span>
                  </div>
                </div>

                {/* Designer's Executive Summary Callout */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-3">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    <span className="w-6 h-6 rounded-full bg-zinc-950 text-white flex items-center justify-center text-[10px] font-bold">AK</span>
                    <span>Project Overview & Scope</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                    {cs.executiveSummary}
                  </p>
                </div>

              </div>
            </section>

            {/* Main Single-Page Behance Presentation Stream */}
            <div className="site-container py-12 sm:py-16 md:py-24 space-y-16 sm:space-y-24">

              {/* 01 • The Problem & Strategy */}
              <section className="space-y-6">
                <div className="space-y-1 border-b border-zinc-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    01 • Context & Challenge
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    The Problem Space & Design Interventions
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {/* The Friction */}
                  <div className="bg-zinc-50 rounded-2xl p-6 sm:p-8 border border-zinc-200/80 space-y-4">
                    <span className="px-2.5 py-1 rounded-md bg-rose-100 text-rose-800 text-xs font-bold inline-block">
                      User Pain Points
                    </span>
                    <h3 className="text-lg font-bold text-zinc-950">
                      {cs.challenge.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {cs.challenge.description}
                    </p>
                    <div className="pt-2 border-t border-zinc-200/70 space-y-1.5">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">Key Friction Areas:</span>
                      <ul className="space-y-1 text-xs text-zinc-700">
                        {cs.challenge.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-rose-500 font-bold shrink-0">✕</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* The Solution */}
                  <div className="bg-zinc-50 rounded-2xl p-6 sm:p-8 border border-zinc-200/80 space-y-4">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold inline-block">
                      The Product Strategy
                    </span>
                    <h3 className="text-lg font-bold text-zinc-950">
                      {cs.solution.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      {cs.solution.description}
                    </p>
                    <div className="pt-2 border-t border-zinc-200/70 space-y-1.5">
                      <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">Design Objectives:</span>
                      <ul className="space-y-1 text-xs text-zinc-700">
                        {cs.solution.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* 02 • User Personas (with Real Royalty-Free Photos) */}
              <section className="space-y-6">
                <div className="space-y-1 border-b border-zinc-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    02 • User Research
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    User Personas & Empathy Profiles
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600">
                    Direct insights collected through user interviews, contextual inquiries, and workflow analysis.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cs.personas.map((persona, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-2xl p-6 sm:p-8 border border-zinc-200/80 shadow-xs space-y-5"
                    >
                      {/* Persona Header with Photographic Avatar */}
                      <div className="flex items-center gap-4 pb-4 border-b border-zinc-100">
                        <img
                          src={persona.avatarUrl}
                          alt={persona.name}
                          className="w-14 h-14 rounded-2xl object-cover border border-zinc-200 shadow-xs shrink-0"
                        />
                        <div>
                          <h4 className="text-base font-bold text-zinc-950">{persona.name}</h4>
                          <div className="text-xs font-medium text-zinc-500">{persona.role}</div>
                        </div>
                      </div>

                      {/* Quote */}
                      <div className="italic text-xs sm:text-sm text-zinc-700 bg-zinc-50 p-4 rounded-xl border border-zinc-100 leading-relaxed">
                        "{persona.quote}"
                      </div>

                      {/* Goals & Frustrations */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                        <div className="space-y-1.5">
                          <span className="font-bold text-zinc-900 block text-[11px] uppercase tracking-wider">
                            Core Goals
                          </span>
                          <ul className="space-y-1 text-zinc-600">
                            {persona.goals.map((g, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-emerald-600 font-bold">✓</span>
                                <span>{g}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-1.5">
                          <span className="font-bold text-zinc-900 block text-[11px] uppercase tracking-wider">
                            Pain Points
                          </span>
                          <ul className="space-y-1 text-zinc-600">
                            {persona.frustrations.map((f, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-rose-500 font-bold">✕</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 03 • Information Architecture & User Journey */}
              {cs.userFlowSteps && (
                <section className="space-y-6">
                  <div className="space-y-1 border-b border-zinc-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                      03 • Workflow Architecture
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                      End-to-End User Journey Flow
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {cs.userFlowSteps.map((flow, idx) => (
                      <div
                        key={idx}
                        className="bg-zinc-50 rounded-2xl p-5 border border-zinc-200/80 space-y-2 relative"
                      >
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-zinc-200 text-zinc-800">
                          Step {flow.step}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-950 pt-1">{flow.title}</h4>
                        <p className="text-xs text-zinc-600 leading-relaxed">{flow.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 04 • Visual Design System & Tokens */}
              <section className="space-y-6">
                <div className="space-y-1 border-b border-zinc-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    04 • Design System
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    Color Tokens, Typography & Spatial Scale
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600">
                    Built in Figma with atomic design tokens for seamless developer handoff and multi-device consistency.
                  </p>
                </div>

                {/* Color Tokens Swatches */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    Tokenized Palette
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {cs.designSystem.colors.map((color, i) => (
                      <div
                        key={i}
                        className="bg-white rounded-xl p-3 border border-zinc-200/80 shadow-2xs space-y-2"
                      >
                        <div
                          style={{ backgroundColor: color.hex }}
                          className="w-full h-12 rounded-lg border border-black/10 shadow-inner"
                        />
                        <div>
                          <div className="text-xs font-bold text-zinc-950">{color.name}</div>
                          <div className="text-[11px] font-mono font-semibold text-zinc-500">{color.hex}</div>
                          <div className="text-[10px] text-zinc-400 mt-0.5 leading-tight">{color.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography & Spatial Rules */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200/80 space-y-3">
                    <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-zinc-600" />
                      <span>Typography Hierarchy</span>
                    </h4>
                    <div className="text-sm font-bold text-zinc-950">
                      {cs.designSystem.typography.family}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cs.designSystem.typography.weights.map((w, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-white border border-zinc-200 text-xs font-medium text-zinc-700">
                          {w}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed pt-1">
                      {cs.designSystem.typography.notes}
                    </p>
                  </div>

                  <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200/80 space-y-3">
                    <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-4 h-4 text-zinc-600" />
                      <span>Spatial Tokens & Standards</span>
                    </h4>
                    <div className="text-xs font-semibold text-zinc-700 space-y-2">
                      <div>
                        <span className="text-zinc-400 block text-[10px] uppercase">Spacing Grid:</span>
                        <p className="font-mono text-zinc-900">{cs.designSystem.tokens.spacing}</p>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px] uppercase">Border Radiuses:</span>
                        <p className="font-mono text-zinc-900">{cs.designSystem.tokens.radius}</p>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px] uppercase">Special Consideration:</span>
                        <p className="text-zinc-700 font-normal">
                          {cs.designSystem.tokens.touchTarget || cs.designSystem.tokens.widgetEngine || cs.designSystem.tokens.accessibility || cs.designSystem.tokens.performance}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 05 • Continuous Behance-Style Screen Showcase */}
              <section className="space-y-10">
                <div className="space-y-1 border-b border-zinc-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    05 • Key Screens & Product Experience
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    Interface Designs & Interaction Details
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600">
                    A comprehensive walkthrough of the primary views, workflows, and interaction models created for this project.
                  </p>
                </div>

                {/* Sequential Showcase Presentation Slides */}
                <div className="space-y-12 sm:space-y-16">
                  {cs.screens.map((screen, idx) => (
                    <div
                      key={screen.id}
                      className="bg-zinc-50/70 rounded-3xl p-6 sm:p-10 border border-zinc-200/80 shadow-xs space-y-8"
                    >
                      {/* Header Information for this screen */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-5 space-y-3">
                          <span className="px-2.5 py-1 rounded-md bg-zinc-900 text-white text-[10px] font-mono uppercase tracking-wider">
                            {screen.badge}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-black text-zinc-950 tracking-tight">
                            {screen.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-semibold text-zinc-500">
                            {screen.tagline}
                          </p>
                          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed pt-1">
                            {screen.description}
                          </p>

                          <div className="space-y-2 pt-3 border-t border-zinc-200">
                            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">Key Deliverables:</span>
                            <ul className="space-y-1.5 text-xs text-zinc-700">
                              {screen.features.map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-start gap-2">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Device Mockup Frame */}
                        <div className="lg:col-span-7 flex items-center justify-center">
                          <div className="w-full">
                            <CaseStudyScreenMockup
                              mockupType={screen.mockupType}
                              project={cs}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 06 • Key Takeaways & Impact */}
              <section className="space-y-6">
                <div className="space-y-1 border-b border-zinc-100 pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    06 • Retrospective
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    What This Project Taught Me
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600">
                    Key takeaways in product design, developer handoff, and iterative user testing.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cs.learnings.map((learning, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-zinc-950 text-white flex items-center justify-center font-bold text-xs">
                        0{idx + 1}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                        {learning}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

            </div>

            {/* Bottom Next Project Footer Banner */}
            <section className="py-12 sm:py-16 bg-zinc-950 text-white border-t border-zinc-900 mt-16">
              <div className="site-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                    Next Project Case Study
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {nextProject.title} ({nextProject.category})
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => navigate('works')}
                    className="px-4 py-2.5 rounded-xl border border-zinc-700 hover:bg-zinc-900 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    All Works
                  </button>

                  <button
                    onClick={() => openCaseStudy(nextProject.id)}
                    className="px-5 py-2.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 text-xs sm:text-sm font-bold transition-all flex items-center gap-2 shadow-xs cursor-pointer"
                  >
                    <span>Read Next Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </Suspense>
    </div>
  );
}
