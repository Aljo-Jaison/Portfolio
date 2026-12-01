import React from 'react';
import {
  Target,
  Lightbulb,
  GitBranch,
  FlaskConical,
  Award,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import ColumsproutDesignEvolution from './ColumsproutDesignEvolution';

const PROJECT_FRAMEWORK_DATA = {
  columsprout: {
    snapshot: {
      role: 'Founding Product Designer',
      timeline: 'Jan 2026 – Present (Ongoing)',
      team: 'Founders, Frontend & AI Engineers (4–6 people)',
      scope: '0-to-1 Merchant Backoffice, Storefront AI Widget & Design System',
      status: 'Shipped & actively iterating with pilot D2C merchants',
    },
    definingSuccess: {
      userNeeds:
        'Merchants needed transparent control over AI tone and product grounding without writing prompts; shoppers needed fast, accurate answers without leaving the product page.',
      businessGoals:
        'Increase assisted conversion rate, reduce repetitive pre-purchase support tickets, and establish a repeatable onboarding flow for new Shopify/D2C brands.',
      constraints:
        'Early-stage startup velocity, zero legacy design system, strict storefront widget performance budget, and variable merchant catalog quality.',
      evaluationCriteria:
        'Time-to-first-live-widget for merchants, brand-tone alignment score, guardrail adherence, and shopper chat-to-cart completion.',
    },
    exploration: {
      concepts:
        'Explored split-pane prompt editors, rule-builder tables, and a floating storefront drawer vs. inline product-page Q&A chips.',
      alternatives:
        'Considered a full-screen standalone chat portal for shoppers, but tested inline contextual drawers to preserve cart context.',
      rejected:
        'Rejected raw system-prompt textareas for merchants because non-technical store owners struggled to predict how prompt edits changed customer replies.',
    },
    tradeoffs: [
      {
        decision: 'Structured Tone Sliders & Guardrail Toggles over Freeform Prompting',
        reasoning:
          'Gives merchants predictable, safe control over brand voice without prompt-engineering knowledge.',
        limitation:
          'Less granular for power users who want custom per-SKU edge-case instructions; mitigated via an optional advanced rules drawer.',
      },
      {
        decision: 'Compact Floating Storefront Drawer over Full-Page Takeover',
        reasoning:
          'Keeps the product imagery, price, and Add-to-Cart button visible while conversing with the assistant.',
        limitation:
          'Requires tight responsive layout discipline on 360px mobile screens so product comparison cards remain readable.',
      },
    ],
    testing: {
      findings:
        'Early merchant walkthroughs revealed uncertainty about whether AI replies were pulling live inventory or stale catalog data.',
      improvements:
        'Added real-time SKU sync indicators, live tone-preview sandboxes, and source-grounded citations directly inside the merchant configuration view.',
    },
    outcome: {
      results:
        'Established the core 0-to-1 product UX and component library used across merchant onboarding, analytics, and storefront chat experiences.',
      implementationStatus:
        'Core merchant flows, design tokens, and storefront widget patterns implemented in production.',
      deliverables:
        'Figma Design System (tokens, components, states), Merchant Backoffice Flows, Storefront AI Widget Specs, Interactive Prototypes.',
    },
    reflection: {
      remainingProblems:
        'Multi-language storefront localization and bulk catalog attribute cleanup still require manual merchant review.',
      differently:
        'I would introduce automated "confidence & fallback" simulation states earlier in the design system so engineers and merchants share the exact edge-case behavior from day one.',
    },
  },

  tutoz: {
    snapshot: {
      role: 'Lead UI/UX Designer',
      timeline: '2025 (4 Months)',
      team: 'IIT Palakkad Research Mentors, Mobile Developers, Product Leads',
      scope: 'End-to-End Mobile App UX (Onboarding, AI Doubt Solver, Notebooks, Gamification)',
      status: 'Designed & handed off for cross-platform mobile build',
    },
    definingSuccess: {
      userNeeds:
        'Students preparing for JEE, NEET, and CBSE needed step-by-step conceptual clarity—not just final answers—plus quick revision notebooks.',
      businessGoals:
        'Drive daily study retention and establish Tutoz as a credible, distraction-free STEM companion backed by academic rigor.',
      constraints:
        'Complex LaTeX equations and chemical diagrams on small mobile viewports, low-bandwidth environments, and diverse grade levels (Classes 8–12).',
      evaluationCriteria:
        'Onboarding completion rate, time from photo/text doubt capture to clear step-by-step comprehension, and weekly revision loop engagement.',
    },
    exploration: {
      concepts:
        'Sketched chat-first tutoring, flashcard-centric revision feeds, and camera-first equation scanning workflows.',
      alternatives:
        'Evaluated a traditional LMS folder hierarchy vs. a subject-and-chapter quick-jump grid paired with an instant AI tutor bar.',
      rejected:
        'Rejected heavy social-feed mechanics and noisy badge popups that distracted students during deep exam-prep sessions.',
    },
    tradeoffs: [
      {
        decision: 'Expandable Step-by-Step Accordion Solutions over Long Wall-of-Text Answers',
        reasoning:
          'Reduces cognitive overload on mobile screens and lets students pause to verify each derivation step independently.',
        limitation:
          'Requires extra taps to view all steps at once; solved by adding an "Expand all steps" toggle at the top of each solution.',
      },
      {
        decision: 'Dark Study-Focused Theme with High-Contrast Math Rendering',
        reasoning:
          'Reduces eye strain during late-night exam preparation—when student usage peaks.',
        limitation:
          'Requires careful contrast validation for scanned handwritten notes and diagram overlays.',
      },
    ],
    testing: {
      findings:
        'Student feedback showed that jumping straight into a blank AI chat caused hesitation ("what should I type?"), while formula-sheet shortcuts sped up engagement.',
      improvements:
        'Added guided subject pills, camera-scan prompts, and one-tap "Save to Revision Notebook" actions directly beneath solved derivations.',
    },
    outcome: {
      results:
        'Delivered a cohesive mobile learning experience unifying AI doubt resolution, structured NCERT/competitive syllabi, and spaced-revision notebooks.',
      implementationStatus:
        'Complete high-fidelity UI specifications, component library, and interactive prototypes delivered to the engineering team.',
      deliverables:
        'Mobile UI Design System, 40+ High-Fidelity Screens, Student User Flows, Interactive Figma Prototype.',
    },
    reflection: {
      remainingProblems:
        'Offline caching UX for saved notebooks and handwriting-recognition error correction states need deeper field testing in low-connectivity regions.',
      differently:
        'I would conduct moderated think-aloud sessions with rural and regional-medium students earlier to validate terminology and iconography.',
    },
  },

  ceknpy: {
    snapshot: {
      role: 'Lead UI/UX Designer & Frontend Developer',
      timeline: '2026 (3 Months)',
      team: 'Faculty Advisors, Student Tech Contributors, Self (Design + Frontend)',
      scope: 'Information Architecture, Institutional Web Redesign & WCAG 2.2 AA Frontend Build',
      status: 'Live in production (ceknpy.vercel.app)',
    },
    definingSuccess: {
      userNeeds:
        'Prospective students, parents, and current undergraduates needed fast access to KEAM admissions, KTU exam notices, department syllabi, and placement records.',
      businessGoals:
        'Modernize the institution’s digital credibility, surface accreditation/placement metrics, and reduce administrative phone inquiries.',
      constraints:
        'Legacy multi-level academic content, strict government/university compliance links, and mobile-first usage on low-end campus connections.',
      evaluationCriteria:
        'Clicks-to-key-notice (target ≤ 2 clicks), WCAG 2.2 AA accessibility compliance, and mobile readability across all department pages.',
    },
    exploration: {
      concepts:
        'Explored mega-menu university portals, card-based quick-action hubs, and role-segmented landing paths (Students / Applicants / Faculty).',
      alternatives:
        'Tested a news-feed homepage vs. a structured hero + quick-access utility strip for KEAM, KTU Login, Placements, and e-Procurement.',
      rejected:
        'Rejected deep 4-level dropdowns that replicated the old site’s buried navigation and broke down on mobile touch screens.',
    },
    tradeoffs: [
      {
        decision: 'Flat Role-Oriented Quick Links + Categorized Notice Badges over Deep Nested Menus',
        reasoning:
          'Surfaces urgent academic notices and admission portals immediately above the fold.',
        limitation:
          'Archived historical circulars require a dedicated notices directory page rather than inline homepage listing.',
      },
      {
        decision: 'Semantic HTML & High-Contrast Institutional Blue Palette (#1A3C8C)',
        reasoning:
          'Balances formal academic authority with WCAG 2.2 AA contrast ratios across buttons, tags, and form fields.',
        limitation:
          'Limits decorative low-contrast overlays on campus photography.',
      },
    ],
    testing: {
      findings:
        'Campus student and faculty reviews highlighted that placement statistics and NBA/KTU affiliation details were previously hard to verify on mobile.',
      improvements:
        'Introduced dedicated mobile-friendly stat strips, color-coded notice pills (Admissions, Notices, Events), and sticky quick-navigation.',
    },
    outcome: {
      results:
        'Replaced a fragmented legacy website with a unified, accessible institutional portal featuring clear department hierarchies and fast notice discovery.',
      implementationStatus:
        'Fully designed, built in React/Tailwind, and deployed live.',
      deliverables:
        'IA Sitemap, Institutional Design System, Responsive Web Screens, Production Frontend Codebase.',
    },
    reflection: {
      remainingProblems:
        'A lightweight CMS workflow for non-technical administrative staff to publish PDF circulars without developer assistance.',
      differently:
        'I would build an automated PDF-notice parser/preview template earlier so departmental updates require zero manual formatting.',
    },
  },

  mkskab: {
    snapshot: {
      role: 'UI/UX Designer & Frontend Developer',
      timeline: '2026 (6 Weeks)',
      team: 'Company Stakeholders, Operations Lead, Self (Design + Frontend)',
      scope: 'B2B Brand Web Presence, Heavy Fleet Catalog & RFQ Lead Flow',
      status: 'Shipped & live in production',
    },
    definingSuccess: {
      userNeeds:
        'Procurement managers and industrial contractors needed to verify safety credentials, inspect fleet capacity, and submit RFQs without back-and-forth calls.',
      businessGoals:
        'Elevate B2B trust for enterprise tenders and increase qualified quote requests for heavy machinery and construction contracts.',
      constraints:
        'Dense technical equipment specs, field engineers browsing on mobile devices at construction sites, and strict industrial branding.',
      evaluationCriteria:
        'Time-to-RFQ submission, clarity of machinery specifications on mobile, and immediate visibility of compliance/safety credentials.',
    },
    exploration: {
      concepts:
        'Explored brochure-style corporate landing pages, filterable equipment spec tables, and multi-step vs. single-screen RFQ forms.',
      alternatives:
        'Evaluated PDF-download-only fleet catalogs against interactive web cards with instant spec summaries.',
      rejected:
        'Rejected multi-page gated PDFs that forced procurement leads to download large files on mobile data just to check crane or excavator availability.',
    },
    tradeoffs: [
      {
        decision: 'Structured Fleet Spec Cards + Direct RFQ CTA over Dense Engineering Tables',
        reasoning:
          'Makes tonnage, availability, and service scope scannable on mobile screens at job sites.',
        limitation:
          'Full CAD/compliance datasheets remain linked as optional downloads for final tender paperwork.',
      },
      {
        decision: 'Streamlined Single-View RFQ Intake over Multi-Step Wizard',
        reasoning:
          'Reduces drop-off for busy site managers who already know the equipment category and project timeline.',
        limitation:
          'Very complex multi-site tenders still rely on follow-up consultation after initial submission.',
      },
    ],
    testing: {
      findings:
        'Stakeholder review showed that clients looked for past project scale and safety compliance before clicking "Request a Quote."',
      improvements:
        'Moved project track-record metrics and capability highlights above the fleet catalog and simplified the RFQ form fields.',
    },
    outcome: {
      results:
        'Delivered a credible, high-contrast B2B web platform that bridges heavy-industrial authority with frictionless digital RFQ capture.',
      implementationStatus:
        'Designed and implemented in production with responsive mobile views.',
      deliverables:
        'B2B Information Architecture, Fleet Catalog UI, RFQ Conversion Flow, Responsive Production Site.',
    },
    reflection: {
      remainingProblems:
        'Live fleet availability calendar integration for real-time equipment scheduling.',
      differently:
        'I would include an instant downloadable "Company Capability Deck" summary generated from the live site data for tender committees.',
    },
  },
};

export function CaseStudyProjectSnapshot({ projectId }) {
  const data = PROJECT_FRAMEWORK_DATA[projectId];
  if (!data) return null;
  const { snapshot } = data;

  const items = [
    { label: 'Role', value: snapshot.role },
    { label: 'Timeline', value: snapshot.timeline },
    { label: 'Team', value: snapshot.team },
    { label: 'Scope', value: snapshot.scope },
    { label: 'Status', value: snapshot.status },
  ];

  return (
    <div className="bg-zinc-50/90 rounded-2xl p-5 sm:p-6 border border-zinc-200/80 shadow-2xs">
      <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-4">
        01 — Project Overview &amp; Snapshot
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {item.label}
            </div>
            <div className="text-xs sm:text-sm font-bold text-zinc-900 leading-snug">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyAdditionalTopics({ projectId }) {
  const data = PROJECT_FRAMEWORK_DATA[projectId];
  if (!data) return null;

  const { definingSuccess, exploration, tradeoffs, testing, outcome } = data;

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 05 — Defining Success */}
      <section aria-labelledby="topic-defining-success" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            05 — Defining Success
          </div>
          <h2
            id="topic-defining-success"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight"
          >
            Goals, Constraints &amp; Evaluation Criteria
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-950">
              <Target className="w-4 h-4 text-zinc-700" aria-hidden="true" />
              <span>User Needs</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {definingSuccess.userNeeds}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-950">
              <Award className="w-4 h-4 text-zinc-700" aria-hidden="true" />
              <span>Business Goals</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {definingSuccess.businessGoals}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
            <div className="text-sm font-bold text-zinc-950">Constraints</div>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {definingSuccess.constraints}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2">
            <div className="text-sm font-bold text-zinc-950">Evaluation Criteria</div>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {definingSuccess.evaluationCriteria}
            </p>
          </div>
        </div>
      </section>

      {/* 06 — Exploration & Ideation */}
      <section aria-labelledby="topic-exploration" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            06 — Exploration &amp; Ideation
          </div>
          <h2
            id="topic-exploration"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight"
          >
            {projectId === 'columsprout'
              ? 'Design Evolution & Key Iterations'
              : 'Early Concepts, Alternatives & Rejected Ideas'}
          </h2>
        </div>

        {projectId !== 'columsprout' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-zinc-950">Early Concepts &amp; Wireframes</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {exploration.concepts}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <GitBranch className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-zinc-950">Alternative Approaches</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {exploration.alternatives}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-zinc-950">Rejected Ideas</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {exploration.rejected}
              </p>
            </div>
          </div>
        )}

        {projectId === 'ceknpy' && (
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-100">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                  Homepage Wireframe → Final UI Evolution
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600">
                  Low-fidelity structural wireframes across the Home, Events, and Department pages compared against the final high-contrast institutional portal.
                </p>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shrink-0">
                Lo-Fi Wireframes → Shipped UI
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 3 Cropped Wireframe Screens */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-200/80 flex flex-col items-center text-center space-y-2.5">
                  <div className="w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-white">
                    <img
                      src="/assets/case-studies/cek/wireframe-home.webp"
                      alt="CEK Home Page wireframe showing hero banner, Notice Board, Tenders, At a Glance metrics, and departments"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-zinc-950">Home Page</div>
                    <p className="text-[11px] text-zinc-600 leading-snug">
                      Hero banner, Notice Board, Tenders, At a Glance stats, and department shortcuts.
                    </p>
                  </div>
                </div>

                <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-200/80 flex flex-col items-center text-center space-y-2.5">
                  <div className="w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-white">
                    <img
                      src="/assets/case-studies/cek/wireframe-events.webp"
                      alt="CEK Events Page wireframe showing chronological campus event cards with club tags, dates, and venues"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-zinc-950">Events Page</div>
                    <p className="text-[11px] text-zinc-600 leading-snug">
                      Chronological event cards with club badges, dates, venues, and status tags.
                    </p>
                  </div>
                </div>

                <div className="bg-zinc-50 rounded-xl p-3 border border-zinc-200/80 flex flex-col items-center text-center space-y-2.5">
                  <div className="w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-white">
                    <img
                      src="/assets/case-studies/cek/wireframe-department.webp"
                      alt="CEK Department Page wireframe for CSE showing sub-navigation, programs offered, Vision, Mission, PEOs, and POs"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-zinc-950">Department — CSE</div>
                    <p className="text-[11px] text-zinc-600 leading-snug">
                      Department sub-nav, intake capacity, Vision/Mission, and NBA PEO/PO/PSO bars.
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Homepage UI Comparison */}
              <div className="lg:col-span-4 bg-zinc-50 rounded-xl p-4 border border-zinc-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-950">Final Shipped Homepage UI</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#1A3C8C]/10 text-[#1A3C8C] text-[10px] font-bold">
                    Live Design
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden border border-zinc-200 bg-white">
                  <img
                    src="/assets/case-studies/cek/cek-hero-site.webp"
                    alt="Final CEK homepage UI showing institutional blue navigation, campus hero, and quick portal access"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <ul className="space-y-1.5 text-[11px] sm:text-xs text-zinc-600 leading-relaxed pt-1">
                  <li>
                    <strong className="text-zinc-900">What changed:</strong> Replaced generic gray hero sliders with direct KEAM, KTU Portal, and Placements quick links above the fold.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Visual refinement:</strong> Applied the WCAG 2.2 AA `#1A3C8C` institutional palette and tightened vertical spacing across sections.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {projectId === 'mkskab' && (
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-100">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                  Homepage Wireframe → Final UI Evolution
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600">
                  Validating the B2B information hierarchy, tabbed equipment-rental explorer, and quote conversion flow before applying industrial branding.
                </p>
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 shrink-0">
                Lo-Fi Wireframe → Shipped UI
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Low-Fidelity Wireframe */}
              <div className="lg:col-span-6 bg-zinc-50 rounded-xl p-4 border border-zinc-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-950">Low-Fidelity Homepage Wireframe</span>
                  <span className="px-2 py-0.5 rounded-md bg-zinc-200/80 text-zinc-700 text-[10px] font-bold">
                    Structure &amp; Hierarchy
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden border border-zinc-200 bg-white flex justify-center p-2">
                  <img
                    src="/assets/case-studies/mkskab/wireframe-homepage.webp"
                    alt="MK SKAB low-fidelity homepage wireframe showing hero, trust badges, Vision/Mission/Quality cards, tabbed Services explorer, and quote banner"
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-[360px] h-auto object-contain rounded"
                  />
                </div>
              </div>

              {/* Final Homepage UI Comparison */}
              <div className="lg:col-span-6 bg-zinc-50 rounded-xl p-4 border border-zinc-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-950">Final Shipped Homepage UI</span>
                  <span className="px-2 py-0.5 rounded-md bg-zinc-950 text-white text-[10px] font-bold">
                    Live Design
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden border border-zinc-200 bg-white">
                  <img
                    src="/assets/case-studies/mkskab/screen-homepage.webp"
                    alt="Final MK SKAB homepage UI showing industrial hero, trust pillars, and direct quote CTA"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 leading-relaxed pt-2">
                  <li>
                    <strong className="text-zinc-900">Hero &amp; Trust Strip:</strong> Preserved the split hero and 4-pillar trust bar (Safety First, Quality Assured, On Time Delivery, Client Satisfaction) with real industrial photography.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Services &amp; Capabilities:</strong> Translated the wireframe’s left-rail category switcher into an interactive fleet &amp; contracting explorer with direct <strong className="text-zinc-900">Get a Quote</strong> CTAs.
                  </li>
                  <li>
                    <strong className="text-zinc-900">Conversion Focus:</strong> Elevated the bottom RFQ banner and streamlined contact details for procurement managers on mobile and desktop.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {projectId === 'columsprout' && <ColumsproutDesignEvolution />}
      </section>

      {/* 07 — Design Decisions & Trade-offs (skipped for Columsprout since covered in Design Iterations above) */}
      {projectId !== 'columsprout' && (
        <section aria-labelledby="topic-tradeoffs" className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
              07 — Design Decisions &amp; Trade-offs
            </div>
            <h2
              id="topic-tradeoffs"
              className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight"
            >
              Reasoning Behind Key Choices &amp; Limitations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tradeoffs.map((item) => (
              <div
                key={item.decision}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3"
              >
                <h3 className="text-base sm:text-lg font-bold text-zinc-950 leading-snug">
                  {item.decision}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  <strong className="text-zinc-900">Reasoning:</strong> {item.reasoning}
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pt-2 border-t border-zinc-100">
                  <strong className="text-zinc-900">Trade-off / Limitation:</strong> {item.limitation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10 — Testing & Iteration + 11 — Outcome & Impact */}
      <section aria-labelledby="topic-testing-outcome" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            10 &amp; 11 — Testing, Iteration &amp; Outcome
          </div>
          <h2
            id="topic-testing-outcome"
            className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight"
          >
            Usability Findings, Iterations &amp; Tangible Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                10. Testing &amp; Iteration
              </h3>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              <p>
                <strong className="text-zinc-900">Findings:</strong> {testing.findings}
              </p>
              <p>
                <strong className="text-zinc-900">Improvements:</strong> {testing.improvements}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">
                11. Outcome &amp; Impact
              </h3>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              <p>
                <strong className="text-zinc-900">Verified Results:</strong> {outcome.results}
              </p>
              <p>
                <strong className="text-zinc-900">Implementation Status:</strong>{' '}
                {outcome.implementationStatus}
              </p>
              <p>
                <strong className="text-zinc-900">Tangible Deliverables:</strong>{' '}
                {outcome.deliverables}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
