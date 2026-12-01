import React, { useState, useEffect } from 'react';
import { ZoomIn, X, Lock, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const APPEARANCE_ITERATIONS = [
  {
    step: '01',
    shortLabel: '01 · Initial Draft',
    title: 'Establishing the configuration foundation',
    url: 'app.columsprout.ai/chats/appearance-v1',
    summary:
      'Split-panel configuration pairing essential branding controls, light/dark logo uploads, and widget positioning with a basic storefront preview.',
    tags: ['Identity & branding', 'Logo uploads', 'Widget position', 'Live preview'],
    worked:
      'Clear separation between settings and preview, grouped cards, and explicit widget placement controls.',
    limitation:
      'A single brand color limited customization, and the preview resembled a generic support chatbot rather than a commerce assistant.',
    image: '/assets/case-studies/columsprout/appearance-iter-01.webp',
    imageAlt:
      'Columsprout AI Appearance Iteration 01 showing Identity & Branding, Logos, Widget Position, and basic Live Website Preview',
  },
  {
    step: '02',
    shortLabel: '02 · Expanded',
    title: 'Exploring deeper merchant customization',
    url: 'app.columsprout.ai/chats/appearance-v2',
    summary:
      'Added business-hour messaging, translations, separate main and conversation colors, background styles, typography, and shopping/order preview cards.',
    tags: ['Business hours', 'Translations', 'Typography', 'Contextual preview'],
    worked:
      'Storefront preview evolved to show shopping suggestions and order management with richer brand expression.',
    limitation:
      'Combining visual branding, conversational messaging, and business hours inside Appearance created a long scroll and blurred IA boundaries.',
    image: '/assets/case-studies/columsprout/appearance-iter-02.webp',
    imageAlt:
      'Columsprout AI Appearance Iteration 02 showing business hours messaging, translations, main and conversation colors, font selector, and Luxurion World storefront preview',
  },
  {
    step: '03',
    shortLabel: '03 · Final Design',
    title: 'Structured branding & contextual control',
    url: 'app.columsprout.ai/chats/appearance',
    summary:
      'Reorganized Appearance around brand identity, separated brand vs. utility color palettes (8 inputs), multi-context previews (Home, Order Support, Shop Support), a compact icon rail, and an explicit Save action.',
    tags: ['Brand & utility colors', 'Multi-context preview', 'Compact icon rail', 'Save action'],
    worked:
      'Role-specific colors scaled customization, while a compact icon rail freed horizontal space for side-by-side previewing.',
    limitation:
      'Icon-only navigation trades off label discoverability, and 8 color inputs require clear naming and defaults.',
    image: '/assets/case-studies/columsprout/appearance-iter-03.webp',
    imageAlt:
      'Columsprout AI Appearance Iteration 03 showing Brand color, Utility colors, Logos, compact icon rail, Save action, and multi-context NudgeHaus storefront preview',
  },
];

const APPEARANCE_CARDS = [
  {
    eyebrow: 'Key Finding',
    title: 'Separate brand identity from functional utility',
    body: 'A single brand color could not control every UI state. Splitting brand palettes from role-specific utility colors (8 inputs) and moving behavioral rules out of Appearance kept the workspace focused.',
  },
  {
    eyebrow: 'Key Trade-off',
    title: 'Compact icon rail vs. label discoverability',
    body: 'Collapsing the sidebar into an icon rail freed horizontal room for the multi-context preview (Home, Order Support, Shop Support), trading off immediate text labels for workspace clarity.',
  },
  {
    eyebrow: 'Key Takeaway',
    title: 'Organize complexity around live context',
    body: 'Scaling merchant configuration is not about adding more inputs—it is about grouping visual responsibilities while keeping customer-facing feedback adjacent.',
  },
];

const APPEARANCE_MATRIX = [
  ['Configuration model', 'Grouped cards', 'Expanded settings', 'Structured branding categories'],
  ['Color customization', '1 brand color', '2 (main & chat)', '8 (brand & utility palettes)'],
  ['Preview context', 'Basic chat widget', 'Home & Chat', 'Home, Order & Shop Support'],
  ['Main navigation', 'Expanded sidebar', 'Expanded sidebar', 'Compact icon rail + Save'],
];

const SESSIONS_ITERATIONS = [
  {
    step: '01',
    shortLabel: '01 · Initial Version',
    title: 'Establishing session visibility',
    url: 'app.columsprout.ai/sessions',
    summary:
      'Consolidated Cart Activity, Pages Visited, and Tickets into individual session cards with duration badges and expand/collapse controls.',
    tags: ['Session cards', 'Cart activity (Yes/No)', 'Extended page timeline', 'Tickets panel'],
    worked:
      'Separated customer journeys into identifiable records with product lists, cart values, sequential page visits, and linked tickets.',
    limitation:
      'High default density fit only 2 cards per 1440×1024 viewport; Yes/No cart badges hid whether carts were abandoned or checked out, and no filters existed.',
    image: '/assets/case-studies/columsprout/sessions-iter-01.webp',
    imageAlt:
      'Columsprout AI Sessions Iteration 01 showing standalone Sessions heading, Session NH000/NH001 cards with Cart Activity Yes/No badges, full Pages Visited list, and Tickets panel',
  },
  {
    step: '02',
    shortLabel: '02 · Final Intelligence',
    title: 'Moving towards customer intelligence',
    url: 'app.columsprout.ai/customers/sessions',
    summary:
      'Reordered cards around the customer journey (Pages → Cart → Tickets), added progressive disclosure (+8 pages, +1 more item), outcome-based cart statuses, and a dedicated filter toolbar.',
    tags: ['Pages → Cart → Tickets', 'Abandoned / Checked Out', '+8 pages disclosure', 'Filter bar & Summarize'],
    worked:
      'Summary-first layout fits 3 complete session cards in the same 1440×1024 viewport; Abandoned and Checked Out badges turn raw logs into commercial insight.',
    limitation:
      'Condensing intermediate pages and hiding empty ticket panels requires expanding details for deep debugging and introduces variable card heights.',
    image: '/assets/case-studies/columsprout/sessions-iter-02.webp',
    imageAlt:
      'Columsprout AI Sessions Final Version under Customers > Session Summary showing date/duration/bounce/cart/tickets filter bar, Summarize CTA, Pages Visited first, and Abandoned/Checked Out badges',
  },
];

const SESSIONS_CARDS = [
  {
    eyebrow: 'Key Finding',
    title: 'Behavioral data needs commercial context',
    body: 'Replacing binary Yes/No cart badges with Abandoned and Checked Out statuses answers what actually happened—and connects drop-offs with coupon or checkout tickets.',
  },
  {
    eyebrow: 'Key Trade-off',
    title: 'Completeness vs. scannability',
    body: 'Condensing intermediate pages (+8 pages) and omitting empty ticket panels increased 1440×1024 viewport density from 2 to 3 cards while keeping full details one click away.',
  },
  {
    eyebrow: 'Key Takeaway',
    title: 'Turn activity logs into an investigative workspace',
    body: 'Reordering cards around the customer journey (Pages → Cart → Tickets) and adding date, duration, bounce, cart, and ticket filters supports fast merchant triage.',
  },
];

const SESSIONS_MATRIX = [
  ['Information hierarchy', 'Cart → Pages → Tickets', 'Pages → Cart → Tickets'],
  ['Viewport density (1440×1024)', '2 full cards visible', '3 full cards visible'],
  ['Cart status', 'Yes / No', 'Abandoned / Checked Out / Empty'],
  ['Filtering & navigation', 'Standalone Sessions (no filters)', 'Customers → Session Summary + Filter bar'],
];

const PREFERENCES_ITERATIONS = [
  {
    step: '01',
    shortLabel: '01 · Initial Draft',
    title: 'Establishing conversational customization',
    url: 'app.columsprout.ai/chats/preferences-v1',
    summary:
      'Split-panel configuration combining Language & Tone and Conversational Starters on the left with a persistent Luxurion World storefront preview on the right.',
    tags: ['Language & Tone', 'Concierge & support msgs', 'Signature dropdown', 'Persistent preview'],
    worked:
      'Separated greeting, concierge, and support messages by customer context while keeping currency and time format accessible.',
    limitation:
      'Expanded sidebar and persistent preview constrained horizontal editing space, crowded field spacing, and limited signature customization to a dropdown.',
    image: '/assets/case-studies/columsprout/preferences-iter-01.webp',
    imageAlt:
      'Columsprout AI Preferences Iteration 01 showing split-panel Language & Tone, Conversational Starters, signature dropdown, and persistent storefront preview',
  },
  {
    step: '02',
    shortLabel: '02 · Final Draft',
    title: 'Creating a focused configuration workspace',
    url: 'app.columsprout.ai/chats/preferences',
    summary:
      'Transitioned to a dedicated, form-focused workspace without a persistent preview—giving inputs more room, increasing field separation, and replacing the signature dropdown with free-text input.',
    tags: ['Dedicated form workspace', 'Spacious form layout', 'Free-text signature', 'Compact icon rail'],
    worked:
      'Task-focused layout reduced visual competition, increased field separation, and unified the compact icon rail across Appearance, Preferences, and Sessions.',
    limitation:
      'Removing the persistent preview trades off immediate copy/overflow verification—creating an opportunity for an optional toggleable preview panel.',
    image: '/assets/case-studies/columsprout/preferences-iter-02.webp',
    imageAlt:
      'Columsprout AI Preferences Final Draft showing dedicated form-focused workspace, spacious inputs, free-text signature field, and compact icon rail',
  },
];

const PREFERENCES_CARDS = [
  {
    eyebrow: 'Key Finding',
    title: 'Adapt configuration layouts to the task',
    body: 'Visual branding (Appearance) benefits from a persistent storefront preview, whereas text-heavy communication settings (Preferences) benefit from wider, distraction-free form fields.',
  },
  {
    eyebrow: 'Key Trade-off',
    title: 'Focused editing vs. contextual feedback',
    body: 'Removing the persistent preview gave form fields more breathing room and reduced visual competition, though merchants lose instant overflow checks—solvable via an optional Show preview toggle.',
  },
  {
    eyebrow: 'Key Takeaway',
    title: 'Standardization vs. personalization',
    body: 'Switching Signature & Naming from a dropdown to free-text input gives merchants brand flexibility while retaining separate Greeting, Concierge, and Support touchpoints.',
  },
];

const PREFERENCES_MATRIX = [
  ['Configuration approach', 'Split-panel editing', 'Form-focused editing'],
  ['Storefront preview', 'Persistently visible', 'Removed (task-focused)'],
  ['Signature customization', 'Dropdown selection', 'Free-text input'],
  ['Form layout & spacing', 'Compact field spacing', 'Wider fields & spacious separation'],
];

function NativeEvolutionSection({
  heading,
  subheading,
  iterations,
  activeIndex,
  onSelect,
  onZoom,
  summaryCards,
  matrixHeaders,
  matrixRows,
  densityPill,
}) {
  const [showMatrix, setShowMatrix] = useState(false);
  const current = iterations[activeIndex];

  return (
    <div className="space-y-6">
      {/* Native Section Heading */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-zinc-950 tracking-tight">
            {heading}
          </h3>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
            {subheading}
          </p>
        </div>

        {/* Clean Pill Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-100 p-1 rounded-xl border border-zinc-200/80 shrink-0 w-fit">
          {iterations.map((iter, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={iter.step}
                type="button"
                onClick={() => onSelect(idx)}
                className={`px-3.5 py-2 min-h-[44px] rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-zinc-950 text-white shadow-2xs'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                {iter.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Signature #F6F5FF Stage Container */}
      <div className="p-5 sm:p-7 md:p-8 rounded-3xl bg-[#F6F5FF] border border-indigo-100 shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Browser Chrome Screenshot Frame (7 cols) */}
          <div className="lg:col-span-7">
            <div
              onClick={() => onZoom(current)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onZoom(current);
                }
              }}
              className="rounded-2xl border border-zinc-200/90 overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group hover:border-[#423EC7]/50"
              aria-label={`Inspect ${current.title} screenshot`}
            >
              {/* Browser Chrome Header matching Key Screens */}
              <div className="bg-zinc-100/90 px-4 py-2.5 border-b border-zinc-200/80 flex items-center justify-between text-xs select-none">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/60 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/60 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/60 inline-block" />
                </div>
                <div className="px-2.5 py-0.5 rounded-md bg-white border border-zinc-200/80 text-[11px] text-zinc-700 font-mono flex items-center gap-1.5 shadow-2xs">
                  <Lock className="w-2.5 h-2.5 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[180px] sm:max-w-[260px]">{current.url}</span>
                </div>
                <div className="flex items-center text-zinc-600 group-hover:text-[#3530B2] transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </div>

              <img
                src={current.image}
                alt={current.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover bg-white"
              />
            </div>
          </div>

          {/* Right: Clean Rationale Card (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#3530B2] bg-[#423EC7]/10 px-2.5 py-1 rounded-md">
                Iteration {current.step}
              </span>
              {densityPill}
            </div>

            <div className="space-y-2">
              <h4 className="text-lg sm:text-xl font-bold text-zinc-950 leading-snug">
                {current.title}
              </h4>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200/80 text-xs font-semibold text-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-zinc-100 text-sm leading-relaxed text-zinc-600">
              <p>
                <strong className="text-zinc-950">What worked:</strong> {current.worked}
              </p>
              <p>
                <strong className="text-zinc-950">Limitation:</strong> {current.limitation}
              </p>
            </div>

            {activeIndex < iterations.length - 1 && (
              <button
                type="button"
                onClick={() => onSelect(activeIndex + 1)}
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-50 hover:bg-zinc-950 text-zinc-900 hover:text-white border border-zinc-200 hover:border-zinc-950 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Next: {iterations[activeIndex + 1].shortLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* 3 Clean Bento Summary Cards matching Columsprout style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {summaryCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-zinc-200/80 shadow-2xs space-y-2.5"
            >
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3530B2]">
                {card.eyebrow}
              </div>
              <h5 className="text-base sm:text-lg font-bold text-zinc-950 leading-snug">{card.title}</h5>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        {/* Subtle Compact Comparison Drawer */}
        <div>
          <button
            type="button"
            onClick={() => setShowMatrix(!showMatrix)}
            aria-expanded={showMatrix}
            className="inline-flex items-center gap-1.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-[#3530B2] hover:text-zinc-950 transition-colors cursor-pointer"
          >
            <span>{showMatrix ? 'Hide iteration comparison' : 'Compare iterations side-by-side'}</span>
            {showMatrix ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          {showMatrix && (
            <div className="mt-3 overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-900 font-bold">
                    {matrixHeaders.map((h, i) => (
                      <th
                        key={h}
                        className={`py-2.5 px-4 ${i === matrixHeaders.length - 1 ? 'text-[#423EC7]' : ''}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-600">
                  {matrixRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td
                          key={`${row[0]}-${i}`}
                          className={`py-2.5 px-4 ${
                            i === 0
                              ? 'font-semibold text-zinc-900 whitespace-nowrap'
                              : i === row.length - 1
                              ? 'font-medium text-zinc-900'
                              : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ColumsproutDesignEvolution() {
  const [sessionsIdx, setSessionsIdx] = useState(1);
  const [appearanceIdx, setAppearanceIdx] = useState(2);
  const [preferencesIdx, setPreferencesIdx] = useState(1);
  const [zoomed, setZoomed] = useState(null);

  useEffect(() => {
    if (!zoomed) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  return (
    <div className="space-y-12 pt-2">
      <NativeEvolutionSection
        heading="Session Summary & Customer Intelligence"
        subheading="Restructured session logs around the customer journey (Pages → Cart → Tickets) with progressive disclosure, outcome-based cart statuses, and investigative filtering."
        iterations={SESSIONS_ITERATIONS}
        activeIndex={sessionsIdx}
        onSelect={setSessionsIdx}
        onZoom={setZoomed}
        densityPill={
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700">
            1440×1024: {sessionsIdx === 0 ? '2 cards' : '3 cards'}
          </span>
        }
        summaryCards={SESSIONS_CARDS}
        matrixHeaders={['Design area', 'Iteration 01', 'Final iteration']}
        matrixRows={SESSIONS_MATRIX}
      />

      <NativeEvolutionSection
        heading="Appearance Configuration"
        subheading="Evolved across three iterations from a basic chatbot config into a structured merchant branding workspace with role-specific colors and multi-context previews."
        iterations={APPEARANCE_ITERATIONS}
        activeIndex={appearanceIdx}
        onSelect={setAppearanceIdx}
        onZoom={setZoomed}
        summaryCards={APPEARANCE_CARDS}
        matrixHeaders={['Design area', 'Iteration 01', 'Iteration 02', 'Iteration 03']}
        matrixRows={APPEARANCE_MATRIX}
      />

      <NativeEvolutionSection
        heading="Preferences & Communication Configuration"
        subheading="Transitioned from a shared split-panel layout to a dedicated, spacious form workspace—adapting the layout to text-heavy communication editing while preserving context-specific messages."
        iterations={PREFERENCES_ITERATIONS}
        activeIndex={preferencesIdx}
        onSelect={setPreferencesIdx}
        onZoom={setZoomed}
        summaryCards={PREFERENCES_CARDS}
        matrixHeaders={['Design area', 'Initial draft', 'Final draft']}
        matrixRows={PREFERENCES_MATRIX}
      />

      {/* Lightbox Modal matching Key Screens */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
        >
          <div
            className="bg-white rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl border border-zinc-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#423EC7] uppercase">
                  Iteration {zoomed.step}
                </span>
                <h5 className="text-sm font-bold text-zinc-950">{zoomed.title}</h5>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-zinc-50 max-h-[80vh] overflow-auto">
              <img
                src={zoomed.image}
                alt={zoomed.imageAlt}
                className="w-full h-auto rounded-lg border border-zinc-200 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
