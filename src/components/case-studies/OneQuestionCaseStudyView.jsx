import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ZoomIn,
  X,
  CheckCircle2,
  Layers,
  Compass,
  Sparkles,
  BookOpen,
  BarChart3,
  MessageSquare,
  Heart,
  Target,
  Zap,
  Search,
  Layout,
  Play,
  RefreshCw,
  Award,
  Users,
} from 'lucide-react';

const FIGMA_DESIGN_URL = 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-101';
const FIGMA_PROTO_URL =
  'https://www.figma.com/proto/DPeXBnlxdMJTEQlwH5tFAg?node-id=10-308&scaling=scale-down&starting-point-node-id=10%3A308';
const FIGMA_DEMO_URL =
  'https://www.figma.com/proto/DPeXBnlxdMJTEQlwH5tFAg?node-id=42-1517&scaling=scale-down';

const AUDIT_FINDINGS = [
  {
    id: 'UX-01',
    area: 'TODAY',
    severity: 'HIGH',
    priority: 'P0',
    title: 'A quick reflection becomes a long scroll',
    observation:
      'Day 1 places the save action near the viewport edge. On Day 2, seven large response rows fill the screen before optional journal and note actions.',
    impact:
      'Users may need to scroll to discover or complete a task advertised as taking about 20 seconds.',
    recommendation:
      'Use compact, accessible 48 px response rows, group optional actions, and keep the save action reachable as content grows.',
    image: '/assets/case-studies/onequestion/audit-ux01.webp',
  },
  {
    id: 'UX-02',
    area: 'TODAY & JOURNAL',
    severity: 'HIGH',
    priority: 'P0',
    title: 'Two reflection methods, unclear relationship',
    observation:
      'Onboarding presents quick answers or paper journaling. On the question screen, the journal action sits below the answer list and Save is disabled before selecting a response.',
    impact:
      'Users may not know whether paper journaling alone counts or whether a quick response is required as well.',
    recommendation:
      'Explicitly distinguish required and optional actions. Test journal-only completion before changing completion rules.',
    image: '/assets/case-studies/onequestion/audit-ux02.webp',
  },
  {
    id: 'UX-03',
    area: 'INSIGHTS',
    severity: 'HIGH',
    priority: 'P0',
    title: 'Answers become unexplained interpretations',
    observation:
      'The app assigns "Mostly steady" to Rest and "Mixed" to Phone / social media, despite the questions asking about energy sources and drains.',
    impact:
      'A shared emotional scale can suggest a change in well-being even when different questions measure different things.',
    recommendation:
      'Preserve the original answer and its question context. Plot only truly comparable responses.',
    image: '/assets/case-studies/onequestion/audit-ux03.webp',
  },
  {
    id: 'UX-04',
    area: 'INSIGHTS',
    severity: 'HIGH',
    priority: 'P1',
    title: 'The pattern graph loses clarity on mobile',
    observation:
      'The 30-day graph requires horizontal scrolling; axis labels and interactive markers are small, and smoothed lines overshoot discrete response levels.',
    impact:
      'Users may struggle to inspect a particular day or perceive values that were never recorded.',
    recommendation:
      'Use responsive weekly views or a contextual reflection list with discrete markers and larger touch targets.',
    image: '/assets/case-studies/onequestion/audit-ux04.webp',
  },
  {
    id: 'UX-05',
    area: 'COMPLETION',
    severity: 'HIGH',
    priority: 'P0',
    title: 'Completion should feel like closure',
    observation:
      'After a reflection, the interface emphasizes the next-question countdown, reminders, a response summary, and multiple progress elements.',
    impact:
      'The experience may redirect attention to future tasks rather than acknowledging the reflection just completed.',
    recommendation:
      'Lead with a saved confirmation and calm closure. State next-question availability without a live seconds counter.',
    image: '/assets/case-studies/onequestion/audit-ux05.webp',
  },
  {
    id: 'UX-06',
    area: 'INSIGHTS',
    severity: 'HIGH',
    priority: 'P1',
    title: 'Insights appear before sufficient context',
    observation:
      'After one reflection, the app displays "Deep reflector" and a dominant theme. A complete 30-day synthesis action also appears on Day 14.',
    impact:
      'Early labels overstate what the available data supports and set inaccurate expectations of completeness.',
    recommendation:
      'Show recent entries first; introduce descriptive summaries only when evidence supports them.',
    image: '/assets/case-studies/onequestion/audit-ux06.webp',
  },
  {
    id: 'UX-07',
    area: 'GLOBAL NAVIGATION',
    severity: 'MEDIUM',
    priority: 'P1',
    title: 'Navigation relies on interpreting icons',
    observation:
      'The calendar and book icons are unlabeled, and Today is represented by a changing day number. The book icon opens insights but suggests journaling elsewhere.',
    impact:
      'New users may need to explore icons before knowing where reflections or insights are stored.',
    recommendation:
      'Introduce labeled Today, Journey, and Insights destinations with a visible active state and Settings gear in the header.',
    image: '/assets/case-studies/onequestion/audit-ux07.webp',
  },
  {
    id: 'UX-08',
    area: 'TODAY & JOURNEY',
    severity: 'MEDIUM',
    priority: 'P1',
    title: 'Progress feels like a performance metric',
    observation:
      'The journey shows a streak, completed count, and locked future days, while Today repeats progress as a percentage, bar, and count.',
    impact:
      'Repeated metrics make a personal practice feel like a task to maintain, conflicting with the no-streaks promise.',
    recommendation:
      'Use one neutral completion count and clearly distinguish completed, current, and upcoming days.',
    image: '/assets/case-studies/onequestion/audit-ux08.webp',
  },
  {
    id: 'UX-09',
    area: 'JOURNAL',
    severity: 'MEDIUM',
    priority: 'P1',
    title: 'Paper journaling has competing content',
    observation:
      'The scrollable journal modal places a commercial notebook recommendation before the main question and guided prompts.',
    impact:
      'Users looking to disconnect and write may be diverted before reaching the prompts they need.',
    recommendation:
      'Prioritize the daily question, prompts, and privacy reassurance in a focused view.',
    image: '/assets/case-studies/onequestion/audit-ux09.webp',
  },
  {
    id: 'UX-10',
    area: 'SETTINGS',
    severity: 'MEDIUM',
    priority: 'P2',
    title: 'Preferences need clearer organization',
    observation:
      'A long preferences modal combines themes, reminder controls, notification phrases, privacy, export, deletion, and prototype test tools.',
    impact:
      'Important data controls are harder to locate, and developer test actions could confuse users.',
    recommendation:
      'Group settings into Reflection, Reminders, and Privacy & Data; isolate demo tools in a prototype menu.',
    image: '/assets/case-studies/onequestion/audit-ux10.webp',
  },
];

const REDESIGN_SCREENS = [
  {
    id: 'today',
    tab: '01 · Today',
    title: 'Today · Focus on the question',
    subtitle: 'The same component supports five or seven response options while keeping optional actions and Save visible.',
    auditLinks: 'UX-01 / 02 / 07 / 08',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-155',
    image: '/assets/case-studies/onequestion/redesign-today.webp',
    decisions: [
      'Keep the prompt central with clear topic/day context and editorial Lora typography.',
      'Group optional depth (Add a note & Paper journal) as compact icon-led buttons.',
      'Predictable saving with disabled Save before selection and labeled bottom navigation.',
    ],
  },
  {
    id: 'depth',
    tab: '02 · Optional Depth',
    title: 'Optional depth · Keep the writing private',
    subtitle: 'Two dedicated paths provide deeper reflection without replacing the required quick response.',
    auditLinks: 'UX-02 / 09',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-263',
    image: '/assets/case-studies/onequestion/redesign-depth.webp',
    decisions: [
      'Question and guided prompts take priority; the commercial notebook shopping link is excluded.',
      'Paper journaling records completion only, and local personal notes remain optional.',
      'Clean Cancel / Close / Confirm paths return directly to Today with the selected response retained.',
    ],
  },
  {
    id: 'closure',
    tab: '03 · Calm Closure',
    title: 'Completion · A moment of closure',
    subtitle: 'Restore reminders as an optional action without reinstating the live countdown timer or test tools.',
    auditLinks: 'UX-05 / 08 / 10',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-327',
    image: '/assets/case-studies/onequestion/redesign-closure.webp',
    decisions: [
      'Reassure first: confirm the saved reflection and display the original selected answer.',
      'Replace the ticking 24h seconds counter with calm next-question availability ("Tomorrow").',
      'Keep reminder controls (enable/disable, check-in time, phrasing) accessible without pressure.',
    ],
  },
  {
    id: 'journey',
    tab: '04 · Journey',
    title: 'Journey · Review, rather than score',
    subtitle: 'Replace streak emphasis with neutral progress and direct access to past reflections.',
    auditLinks: 'UX-07 / 08',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-359',
    image: '/assets/case-studies/onequestion/redesign-journey.webp',
    decisions: [
      'Complete 30-day calendar clearly separates reflected days from upcoming days without lock anxiety.',
      'Recent entries display recorded answers verbatim; tapping any completed day opens editable detail.',
      'Weekly reviews are accessible at milestones without turning reflection into a score.',
    ],
  },
  {
    id: 'insights',
    tab: '05 · Insights',
    title: 'Insights · Preserve the original meaning',
    subtitle: 'Unrelated categorical answers are not comparable along a positive-to-difficult emotional scale.',
    auditLinks: 'UX-03 / 04 / 06',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-411',
    image: '/assets/case-studies/onequestion/redesign-insights.webp',
    decisions: [
      'Avoid unsupported scoring: "Rest" and "Phone / social media" remain contextual answers, not mood scores.',
      'Let patterns emerge honestly instead of showing premature "Deep reflector" labels on Day 1.',
      'Pair readable cards with clear review paths keeping question and answer together.',
    ],
  },
  {
    id: 'synthesis',
    tab: '06 · Cycle Synthesis',
    title: 'Cycle synthesis · Look back with context',
    subtitle: 'The completed-cycle view adds review, archive export, and next-theme exploration without inventing trends.',
    auditLinks: 'UX-03 / 04 / 06 / 10',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=1-447',
    image: '/assets/case-studies/onequestion/redesign-synthesis.webp',
    decisions: [
      'Celebrates 30 moments for yourself with related questions and weekly review entry points.',
      'Keeps personal records accessible via Review history and Markdown archive export.',
      'Unlocks next reflection themes (Career & Direction, Confidence & Trust, Connection & Boundaries).',
    ],
  },
  {
    id: 'preferences',
    tab: '07 · Preferences',
    title: 'Preferences · Make controls discoverable',
    subtitle: 'Separate reflection choices, reminder configuration, and privacy/data actions.',
    auditLinks: 'UX-10 / 05',
    figmaUrl: 'https://www.figma.com/design/DPeXBnlxdMJTEQlwH5tFAg?node-id=23-880',
    image: '/assets/case-studies/onequestion/redesign-preferences.webp',
    decisions: [
      'Separated by user intent into Reflection Cycle, Daily Reminders, and Privacy & Data.',
      'Preserved Markdown (.md) journal archive export in a dedicated data management view.',
      'Protected destructive deletion with confirmation, cancellation, and an export-first option.',
    ],
  },
];

export default function OneQuestionCaseStudyView({
  onBack,
  onNextProject,
  allProjects = [],
  currentId = 'onequestion',
  onSwitchProject,
}) {
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [activeFindingIdx, setActiveFindingIdx] = useState(0);
  const [iaMode, setIaMode] = useState('proposed');
  const [flowMode, setFlowMode] = useState('proposed');
  const [activeRedesignIdx, setActiveRedesignIdx] = useState(0);
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    if (!zoomedImg) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedImg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedImg]);

  const filteredFindings = AUDIT_FINDINGS.filter((f) =>
    severityFilter === 'ALL' ? true : f.severity === severityFilter
  );
  const currentFinding = filteredFindings[activeFindingIdx] || filteredFindings[0];
  const currentRedesign = REDESIGN_SCREENS[activeRedesignIdx];

  return (
    <div className="w-full bg-white text-zinc-900 font-sans selection:bg-[#34483B] selection:text-white">
      {/* Standard Site Container matching the rest of the portfolio */}
      <div className="site-container pt-6 sm:pt-8 pb-24 sm:pb-36 space-y-16 sm:space-y-24">
        {/* =========================================================================
            TOP ACTION BAR: Back to Works & Project Quick Switcher (Uniform across portfolio)
            ========================================================================= */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-zinc-100 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-all cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Works</span>
          </button>

          {allProjects && allProjects.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto py-1">
              {allProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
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
                href={FIGMA_PROTO_URL}
                target="_blank"
                rel="noreferrer"
                className="ml-2 hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-zinc-200 text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors"
              >
                <span>Prototype</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* =========================================================================
            1. HERO / HEADER SECTION (3-Column 5 / 4 / 3 matching Columsprout & Tutoz)
            ========================================================================= */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
            {/* Left Column: Project Info & CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-[1.08]">
                  One Question
                </h1>
                <p className="text-base sm:text-lg font-bold text-zinc-800 tracking-tight">
                  A moment for yourself. Reimagining daily self-reflection.
                </p>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal pt-1">
                  Conducted a 10-issue heuristic UX audit of the One Question mobile app, restructured its information architecture, and designed a calm 20-screen UI system with a 43-frame Figma prototype.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {['Mobile UX Audit', 'Product Redesign', 'Design System', '43-Frame Prototype'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-100/90 border border-zinc-200/80 text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={FIGMA_PROTO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>Explore Prototype</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={FIGMA_DESIGN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 text-sm font-bold transition-all cursor-pointer"
                >
                  <span>Figma File</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Center: Cropped Hero Mockup Visual (4 cols) */}
            <div className="lg:col-span-4 relative flex flex-col items-center justify-center">
              <div className="relative select-none w-full max-w-[460px] mx-auto flex items-center justify-center py-2">
                <img
                  src="/assets/case-studies/onequestion/hero-cover.webp"
                  fetchpriority="high"
                  decoding="async"
                  alt="One Question redesigned Today and Journey mobile screens"
                  className="w-full h-auto object-contain select-none drop-shadow-md transition-transform duration-300 hover:scale-[1.02] cursor-pointer rounded-2xl"
                  onClick={() =>
                    setZoomedImg({
                      src: '/assets/case-studies/onequestion/hero-cover.webp',
                      title: 'One Question • Redesigned Mobile Experience',
                    })
                  }
                />
              </div>
            </div>

            {/* Right Column: Tools Used Card (3 cols) */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full min-w-[270px] max-w-[360px] bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                    Tools Used
                  </h4>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs sm:text-sm font-semibold text-zinc-800">
                  {/* Figma */}
                  <div className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 38 57" fill="none" aria-hidden="true">
                      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                    </svg>
                    <span className="truncate">Figma</span>
                  </div>

                  {/* FigJam */}
                  <div className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-purple-600 text-white flex items-center justify-center text-[9px] font-black shrink-0" aria-hidden="true">FJ</span>
                    <span className="truncate">FigJam</span>
                  </div>

                  {/* ChatGPT */}
                  <div className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-zinc-950 text-white flex items-center justify-center text-[9px] font-black shrink-0" aria-hidden="true">AI</span>
                    <span className="truncate">ChatGPT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. PROJECT OVERVIEW & SCOPE (Snapshot + 3 Top Cards matching Columsprout & Tutoz)
            ========================================================================= */}
        <section id="overview" className="space-y-6 scroll-mt-24">
          <div className="bg-zinc-50/90 rounded-2xl p-5 sm:p-6 border border-zinc-200/80 shadow-2xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {[
                ['Role', 'Product Designer (UX Audit & Redesign)'],
                ['Timeline', 'December 2026'],
                ['Context', 'Play Store App · Hiring Evaluation Assessment'],
                ['Scope', '10-Issue Audit, IA, Design System, 20 UI Frames, 43-Frame Prototype'],
                ['Status', 'Completed Assessment & Interactive Prototype'],
              ].map(([label, val]) => (
                <div key={label} className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
                    {label}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-zinc-950 leading-snug">
                    {val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Project Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Layers className="w-5 h-5 text-zinc-800" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Project Overview</h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                Audited the existing One Question daily self-reflection app across a 30-day cycle and redesigned the mobile experience to deliver calm closure, clear navigation, and trustworthy insights.
              </p>
            </div>

            {/* Card 2: Scope */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Target className="w-5 h-5 text-zinc-800" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Scope</h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                End-to-end UX evaluation (10 heuristic findings), P0–P2 prioritization, IA &amp; user flow restructuring, Paper &amp; Forest design system, 20 final mobile screens, and a 43-frame Figma prototype.
              </p>
            </div>

            {/* Card 3: Audience */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Users className="w-5 h-5 text-zinc-800" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Audience</h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
                Beginner journalers seeking structure, busy individuals wanting a ~20 sec daily check-in, personal growth seekers, and physical notebook journalers valuing privacy.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CONTEXT & CHALLENGE
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Why reflection can be difficult
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              The core tension: reflection shouldn&apos;t feel like another performance task. Problem-space hypotheses and behavioral segments inferred from the product&apos;s purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                5 Barriers the Product Aims to Reduce
              </h3>
              <div className="divide-y divide-zinc-100">
                {[
                  ['01', 'Blank-page anxiety', 'Not knowing what to write or where to start.'],
                  ['02', 'Limited time and energy', 'Detailed journaling requires more effort than busy days allow.'],
                  ['03', 'Inconsistent routines', 'Rigid streaks make reflection feel obligatory rather than restorative.'],
                  ['04', 'Lack of structure', 'Unstructured entries are difficult to revisit or connect over time.'],
                  ['05', 'Privacy concerns', 'Sensitive thoughts feel uncomfortable to record digitally without local privacy.'],
                ].map(([num, title, desc]) => (
                  <div key={num} className="py-3 first:pt-0 last:pb-0 flex gap-3.5">
                    <span className="text-xs font-mono font-bold text-[#34483B] pt-0.5">{num}</span>
                    <div>
                      <div className="text-sm font-bold text-zinc-950">{title}</div>
                      <p className="text-xs sm:text-sm text-zinc-700">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="bg-[#34483B] text-white rounded-2xl p-6 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-bold">Reflection, not performance.</h3>
                <p className="text-xs sm:text-sm text-[#F7F5EE]/90 leading-relaxed">
                  The existing prototype promises a quiet daily practice across three stages—<strong>Reflect</strong>, <strong>Revisit</strong>, and <strong>Understand</strong>—yet competing actions, repeated progress bars, live countdown timers, and unexplained mood labels undermine that intent.
                </p>
              </div>

              <div className="bg-[#F7F5EE] rounded-2xl p-6 border border-zinc-200/80 space-y-2.5">
                <h3 className="text-base font-bold text-zinc-950">Jobs To Be Done</h3>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  <strong>Functional:</strong> Reflect in ~20 seconds with minimal effort.{' '}
                  <strong>Emotional:</strong> Express thoughts in a private, non-judgmental space.{' '}
                  <strong>Long-term:</strong> Recognize recurring experiences when revisiting entries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. USER PERSONAS & EMPATHY PROFILES
            ========================================================================= */}
        <section id="personas" className="space-y-6 scroll-mt-24">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              User Personas &amp; Empathy Profiles
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Behavioral profiles synthesized from the app&apos;s onboarding promise, daily prompts, and 30-day journaling workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {[
                {
                  title: 'Beginner Journalers',
                  desc: 'Want a simple starting point without blank-page anxiety.',
                  icon: <Sparkles className="w-5 h-5 text-[#34483B] shrink-0" aria-hidden="true" />,
                },
                {
                  title: 'Busy Professionals',
                  desc: 'Want a ~20 sec daily check-in that fits hectic schedules.',
                  icon: <Zap className="w-5 h-5 text-[#34483B] shrink-0" aria-hidden="true" />,
                },
                {
                  title: 'Growth Seekers',
                  desc: 'Want honest, contextual insights instead of inflated scores.',
                  icon: <BarChart3 className="w-5 h-5 text-[#34483B] shrink-0" aria-hidden="true" />,
                },
                {
                  title: 'Paper Journalers',
                  desc: 'Prefer pen-and-paper privacy with digital prompts.',
                  icon: <BookOpen className="w-5 h-5 text-[#34483B] shrink-0" aria-hidden="true" />,
                },
              ].map((grp) => (
                <div
                  key={grp.title}
                  className="p-4 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs flex items-center gap-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F7F5EE] flex items-center justify-center shrink-0">
                    {grp.icon}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-950">{grp.title}</h3>
                    <p className="text-xs text-zinc-700 leading-snug mt-0.5">{grp.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Persona 1 */}
              <div className="rounded-3xl p-6 bg-[#F7F5EE] border border-zinc-200/90 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-zinc-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img
                        loading="lazy"
                        decoding="async"
                        src="/assets/case-studies/cek/avatar-female.webp"
                        alt="Ananya Nair persona avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-zinc-950">Ananya Nair, 24</h3>
                      <span className="text-xs font-semibold text-zinc-700 block">
                        Busy Early-Career Designer
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    &ldquo;I want to pause for 20 seconds at night without another app turning my feelings into a streak.&rdquo;
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        &ldquo;Did my answer actually save, or do I have to write a note?&rdquo;
                      </p>
                    </div>

                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Feels</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Pressured by live countdown timers and streak counters.
                      </p>
                    </div>

                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Needs</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Compact choices, reachable Save, and calm closure.
                      </p>
                    </div>

                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Long scrolling on 7-option days and unlabeled icons.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Persona 2 */}
              <div className="rounded-3xl p-6 bg-[#F7F5EE] border border-zinc-200/90 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-zinc-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img
                        loading="lazy"
                        decoding="async"
                        src="/assets/case-studies/cek/avatar-male.webp"
                        alt="Rohan Menon persona avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-zinc-950">Rohan Menon, 29</h3>
                      <span className="text-xs font-semibold text-zinc-700 block">
                        Paper Journaler &amp; Growth Seeker
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    &ldquo;I write deep thoughts in my physical notebook, and I want my 30-day insights to stay accurate.&rdquo;
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs">
                  <div className="grid grid-cols-2 gap-4 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-200/80 -translate-y-1/2 pointer-events-none" />
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200/80 -translate-x-1/2 pointer-events-none" />

                    <div className="space-y-1 pb-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Thinks</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        &ldquo;Why did choosing ‘Rest’ label my mood as ‘Mostly steady’?&rdquo;
                      </p>
                    </div>

                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Feels</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Skeptical when graphs interpolate values never recorded.
                      </p>
                    </div>

                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Needs</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Question + verbatim answer together and clean Markdown export.
                      </p>
                    </div>

                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-950 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-[#34483B] shrink-0" aria-hidden="true" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-xs text-zinc-700 leading-tight">
                        Notebook shopping ads before prompts and cluttered settings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. HEURISTIC UX AUDIT (UX-01 to UX-10)
            ========================================================================= */}
        <section id="ux-audit" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Heuristic UX Audit Findings
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Evaluated Days 1–3 and Day 14/30 demo states across core task friction, closure, navigation, and answer interpretation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-zinc-100 p-1 rounded-xl border border-zinc-200/80 shrink-0 w-fit">
              {[
                ['ALL', 'All (10)'],
                ['HIGH', 'High Severity (6)'],
                ['MEDIUM', 'Medium (4)'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSeverityFilter(key);
                    setActiveFindingIdx(0);
                  }}
                  className={`px-3 py-1.5 min-h-[44px] rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    severityFilter === key
                      ? 'bg-[#34483B] text-white'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-7 rounded-3xl bg-[#F7F5EE] border border-zinc-200/80 space-y-6">
            <div className="flex flex-wrap gap-2">
              {filteredFindings.map((item, idx) => {
                const active = idx === activeFindingIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveFindingIdx(idx)}
                    className={`px-3 py-2 min-h-[44px] rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-zinc-950 text-white border-zinc-950 shadow-2xs'
                        : 'bg-white text-zinc-800 border-zinc-200 hover:border-[#34483B]'
                    }`}
                  >
                    {item.id} · {item.area}
                  </button>
                );
              })}
            </div>

            {currentFinding && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImg({
                        src: currentFinding.image,
                        title: `${currentFinding.id} — ${currentFinding.title}`,
                      })
                    }
                    className="group relative w-full rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm cursor-pointer text-left"
                    aria-label={`Zoom ${currentFinding.id} screen evidence`}
                  >
                    <img
                      src={currentFinding.image}
                      alt={`${currentFinding.id} observed screen evidence: ${currentFinding.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-zinc-950/85 text-white text-xs font-semibold inline-flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zoom Evidence</span>
                    </span>
                  </button>
                </div>

                <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[#34483B] bg-[#DEE5D7] px-2.5 py-1 rounded-md">
                      {currentFinding.id} / {currentFinding.area}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-800">
                      Severity: {currentFinding.severity} · Priority: {currentFinding.priority}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-zinc-950">
                    {currentFinding.title}
                  </h3>

                  <div className="space-y-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                    <p>
                      <strong className="text-zinc-950">Observation:</strong> {currentFinding.observation}
                    </p>
                    <p>
                      <strong className="text-zinc-950">Potential User Impact:</strong> {currentFinding.impact}
                    </p>
                    <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-[#34483B]/15 text-zinc-900">
                      <strong className="text-[#34483B]">Recommended Change:</strong>{' '}
                      {currentFinding.recommendation}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* =========================================================================
            6. GOALS, CONSTRAINTS & EVALUATION CRITERIA + DESIGN PROCESS
            ========================================================================= */}
        <section className="space-y-12">
          <div className="space-y-6">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                Goals, Constraints &amp; Evaluation Criteria
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Prioritizing answer integrity and daily reflection ease while acknowledging assessment constraints.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-zinc-950">
                  <Target className="w-4 h-4 text-[#34483B]" aria-hidden="true" />
                  <span>User Needs</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  Complete a daily check-in in ~20 seconds without scrolling past the fold, keep optional notes/paper journaling private, and revisit accurate answers without streak anxiety.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-zinc-950">
                  <Award className="w-4 h-4 text-[#34483B]" aria-hidden="true" />
                  <span>Assessment &amp; Product Goals</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  Audit the live prototype honestly, prioritize trust-critical fixes first (P0 answer integrity &amp; closure), and deliver a connected, production-ready Figma component system.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
                <div className="text-sm font-bold text-zinc-950">Constraints</div>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  Evaluation relied on supplied walkthrough screenshots (Days 1–3, Day 14/30 demo states) on a 390×844 px mobile canvas with no live backend or moderated user-testing metrics.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
                <div className="text-sm font-bold text-zinc-950">Evaluation Criteria</div>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  43/43 prototype frames reachable, 48 px minimum response row height, verified color contrast (Forest/Paper 9.01:1), and clear separation of demo tools from production UI.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                A Human-Centered, Product Design Process
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                From heuristic walkthrough and P0/P1/P2 prioritization to an interactive 43-frame Figma prototype.
              </p>
            </div>

            <div className="overflow-x-auto py-4">
              <div className="flex items-start justify-between min-w-[720px] gap-3 relative px-4">
                <div className="absolute top-5 left-10 right-10 h-[2px] border-t-2 border-dotted border-zinc-300 -z-0" />
                {[
                  { icon: <Search className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Discover', desc: 'Product & JTBD framing' },
                  { icon: <Compass className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Audit', desc: '10 heuristic findings' },
                  { icon: <Target className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Prioritize', desc: 'P0–P2 impact matrix' },
                  { icon: <Layers className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Architect', desc: 'IA & reflection flows' },
                  { icon: <Layout className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Design', desc: 'Paper/Forest UI system' },
                  { icon: <Play className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Prototype', desc: '43 connected frames' },
                  { icon: <RefreshCw className="w-4 h-4 text-[#34483B]" aria-hidden="true" />, name: 'Verify', desc: 'Structural & a11y checks' },
                ].map((step) => (
                  <div key={step.name} className="flex-1 flex flex-col items-center text-center relative z-10 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-white border border-zinc-300 flex items-center justify-center shadow-xs">
                      {step.icon}
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-zinc-950">{step.name}</div>
                    <p className="text-[11px] text-zinc-700 leading-tight max-w-[95px]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. INFORMATION ARCHITECTURE & USER FLOWS
            ========================================================================= */}
        <section className="space-y-8">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Information Architecture &amp; User Flows
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Restructured primary navigation into three labeled destinations (Today, Journey, Insights) with a dedicated header gear for Preferences, separating required daily response from optional depth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#F7F5EE] rounded-3xl p-5 sm:p-6 border border-zinc-200/80 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                  Information Architecture
                </h3>
                <div className="flex gap-1 bg-white p-1 rounded-xl border border-zinc-200">
                  {[
                    ['existing', 'Existing IA'],
                    ['proposed', 'Proposed IA'],
                  ].map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setIaMode(m)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold cursor-pointer ${
                        iaMode === m ? 'bg-[#34483B] text-white' : 'text-zinc-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomedImg({
                    src:
                      iaMode === 'proposed'
                        ? '/assets/case-studies/onequestion/ia-proposed.webp'
                        : '/assets/case-studies/onequestion/ia-existing.webp',
                    title: iaMode === 'proposed' ? 'Proposed Information Architecture' : 'Existing Information Architecture',
                  })
                }
                className="w-full rounded-2xl overflow-hidden border border-zinc-200 bg-white cursor-pointer"
                aria-label="Inspect Information Architecture diagram"
              >
                <img
                  src={
                    iaMode === 'proposed'
                      ? '/assets/case-studies/onequestion/ia-proposed.webp'
                      : '/assets/case-studies/onequestion/ia-existing.webp'
                  }
                  alt={iaMode === 'proposed' ? 'Proposed One Question information architecture' : 'Existing One Question information architecture'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </button>
            </div>

            <div className="bg-[#F7F5EE] rounded-3xl p-5 sm:p-6 border border-zinc-200/80 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                  Daily Reflection Flow
                </h3>
                <div className="flex gap-1 bg-white p-1 rounded-xl border border-zinc-200">
                  {[
                    ['current', 'Current Flow'],
                    ['proposed', 'Proposed Flow'],
                  ].map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFlowMode(m)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold cursor-pointer ${
                        flowMode === m ? 'bg-[#34483B] text-white' : 'text-zinc-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomedImg({
                    src:
                      flowMode === 'proposed'
                        ? '/assets/case-studies/onequestion/flow-proposed.webp'
                        : '/assets/case-studies/onequestion/flow-current.webp',
                    title: flowMode === 'proposed' ? 'Proposed Daily Reflection Flow' : 'Current Daily Reflection Flow',
                  })
                }
                className="w-full rounded-2xl overflow-hidden border border-zinc-200 bg-white cursor-pointer"
                aria-label="Inspect Daily Reflection Flow diagram"
              >
                <img
                  src={
                    flowMode === 'proposed'
                      ? '/assets/case-studies/onequestion/flow-proposed.webp'
                      : '/assets/case-studies/onequestion/flow-current.webp'
                  }
                  alt={flowMode === 'proposed' ? 'Proposed daily reflection user flow' : 'Current daily reflection user flow'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </button>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. DESIGN SYSTEM
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Design System
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Editorial typography, paper-inspired surfaces, and verified contrast across the final Figma system.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#F7F5EE] rounded-3xl p-6 border border-zinc-200/80 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  ['Paper', '#F7F5EE', 'bg-[#F7F5EE] border border-zinc-300 text-zinc-900'],
                  ['Forest', '#34483B', 'bg-[#34483B] text-white'],
                  ['Sage', '#DEE5D7', 'bg-[#DEE5D7] border border-zinc-300 text-zinc-900'],
                  ['Sand', '#ECE8DE', 'bg-[#ECE8DE] border border-zinc-300 text-zinc-900'],
                  ['Ink', '#242A24', 'bg-[#242A24] text-white'],
                ].map(([name, hex, cls]) => (
                  <div key={name} className="space-y-1.5">
                    <div className={`h-16 rounded-xl flex items-end p-2.5 text-xs font-bold ${cls}`}>
                      {name}
                    </div>
                    <div className="text-xs font-mono text-zinc-700">{hex}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-200/80">
                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 space-y-1">
                  <div className="text-xs font-mono font-bold text-[#34483B]">SERIF HEADINGS</div>
                  <div className="text-xl font-serif font-bold text-zinc-950">Lora · A moment for yourself.</div>
                  <p className="text-xs text-zinc-700">Editorial warmth for daily prompts &amp; closure.</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 space-y-1">
                  <div className="text-xs font-mono font-bold text-[#34483B]">UI &amp; CONTROLS</div>
                  <div className="text-lg font-sans font-bold text-zinc-950">Inter · Choose what feels closest.</div>
                  <p className="text-xs text-zinc-700">Legible, scannable labels across 390×844 px.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {[
                ['48 px response rows', 'Accessible touch targets, clear radio state, and non-color selection indicators.'],
                ['24 px gutters', 'Consistent spacing and predictable Save action placement across 5- and 7-option days.'],
                ['Contrast verified', 'Forest/Paper 9.01:1 and Secondary/Paper 5.69:1 across tested token pairs.'],
              ].map(([t, d]) => (
                <div key={t} className="bg-white rounded-2xl p-5 border border-zinc-200/80 shadow-2xs space-y-1">
                  <div className="text-sm sm:text-base font-bold text-zinc-950">{t}</div>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. FINAL UI REDESIGN (BEFORE -> AFTER WALKTHROUGH)
            ========================================================================= */}
        <section id="redesign" className="space-y-6 scroll-mt-24">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Before → After Redesign Walkthrough
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Compare the original prototype screens side-by-side with the redesigned One Question mobile experience across all 7 key flows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {REDESIGN_SCREENS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRedesignIdx(idx)}
                className={`px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeRedesignIdx === idx
                    ? 'bg-[#34483B] text-white border-[#34483B] shadow-2xs'
                    : 'bg-zinc-50 text-zinc-800 border-zinc-200 hover:border-[#34483B]'
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-7 rounded-3xl bg-[#F7F5EE] border border-zinc-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setZoomedImg({
                    src: currentRedesign.image,
                    title: currentRedesign.title,
                  })
                }
                className="group relative w-full rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm cursor-pointer text-left"
                aria-label={`Zoom ${currentRedesign.title} comparison`}
              >
                <img
                  src={currentRedesign.image}
                  alt={`${currentRedesign.title} before and after comparison`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                <span className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-lg bg-zinc-950/85 text-white text-xs font-semibold inline-flex items-center gap-1.5">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect Screens</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
              <span className="inline-block text-xs font-mono font-bold text-[#34483B] bg-[#DEE5D7] px-2.5 py-1 rounded-md">
                Audit Link: {currentRedesign.auditLinks}
              </span>
              <h3 className="text-lg sm:text-xl font-black text-zinc-950">
                {currentRedesign.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {currentRedesign.subtitle}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-zinc-100 text-xs sm:text-sm text-zinc-700">
                {currentRedesign.decisions.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#34483B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={currentRedesign.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#34483B] text-white text-xs font-bold hover:bg-zinc-950 transition-colors"
                >
                  <span>Open Frame in Figma</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {activeRedesignIdx < REDESIGN_SCREENS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveRedesignIdx(activeRedesignIdx + 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-zinc-100 text-zinc-900 text-xs font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>Next Flow</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            10. EVALUATION & DESIGN HANDOFF
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Structural Verification &amp; Next Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                Structural Checks Completed
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                <li>
                  <strong className="text-zinc-950">Navigation:</strong> 43 of 43 frames reachable from the main start with zero invalid destinations.
                </li>
                <li>
                  <strong className="text-zinc-950">Canvas Integrity:</strong> 20 final UI frames cleanly separated from prototype states and demo menu.
                </li>
                <li>
                  <strong className="text-zinc-950">Contrast &amp; Touch Targets:</strong> Forest/Paper 9.01:1, 48 px response rows, and non-color selection indicators.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#F7F5EE] rounded-2xl p-6 border border-zinc-200/80 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                Still to Validate Manually
              </h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                Design-level checks verify structure, not measured user outcomes. Next validation steps include moderated testing of journal-only completion, screen-reader / dynamic type behavior on device, and OS notification permissions.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={FIGMA_DESIGN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-300 text-xs font-bold text-zinc-900 inline-flex items-center gap-1.5 hover:border-zinc-950"
                >
                  <span>Final UI Designs</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={FIGMA_PROTO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#34483B] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-zinc-950"
                >
                  <span>Connected Prototype</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={FIGMA_DEMO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-300 text-xs font-bold text-zinc-900 inline-flex items-center gap-1.5 hover:border-zinc-950"
                >
                  <span>Demo Navigation</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            11. RETROSPECTIVE & KEY TAKEAWAYS
            ========================================================================= */}
        <section id="retrospective" className="space-y-8 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
                  Retrospective
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  What auditing and redesigning One Question reinforced about calm, trustworthy self-reflection products.
                </p>
              </div>

              <div className="py-2 select-none">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/assets/case-studies/cek/mountain-flag.webp"
                  alt="Mountain summit with flag"
                  className="w-24 sm:w-28 h-auto object-contain select-none"
                />
              </div>

              {onNextProject && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onNextProject}
                    className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <span>Next Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-8 bg-[#F7F5EE] rounded-2xl p-6 sm:p-8 md:p-10 border border-zinc-200/80 shadow-xs space-y-6 relative">
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-zinc-950">
                  Reflections &amp; Key Learnings
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-700 leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-[#34483B] font-bold shrink-0 mt-0.5">✔</span>
                  <span>
                    <strong className="text-zinc-950">Protect data integrity before visual polish:</strong> Fixing unexplained emotional mappings (UX-03) mattered more to user trust than cosmetic UI tweaks.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#34483B] font-bold shrink-0 mt-0.5">✔</span>
                  <span>
                    <strong className="text-zinc-950">Align interaction tone with product promises:</strong> Replacing ticking countdowns and streak metrics with calm closure honored the app&apos;s pressure-free positioning.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#34483B] font-bold shrink-0 mt-0.5">✔</span>
                  <span>
                    <strong className="text-zinc-950">Be transparent about evidence limits:</strong> Separating structural Figma checks from unverified user outcomes builds credibility in design reviews.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {zoomedImg && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setZoomedImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImg.title}
        >
          <div
            className="bg-white rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100">
              <h5 className="text-sm font-bold text-zinc-950">{zoomedImg.title}</h5>
              <button
                type="button"
                onClick={() => setZoomedImg(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-zinc-50 max-h-[82vh] overflow-auto">
              <img
                src={zoomedImg.src}
                alt={zoomedImg.title}
                className="w-full h-auto rounded-lg border border-zinc-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
