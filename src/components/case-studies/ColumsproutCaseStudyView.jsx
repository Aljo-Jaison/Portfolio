import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, ExternalLink, Check, Sparkles, 
  Search, FileText, Lightbulb, Layout, Play, FlaskConical, RefreshCw,
  Building2, Users, Briefcase, Bell, MessageSquare, Heart, 
  Target, Zap, CheckCircle2, ChevronRight, Monitor,
  Compass, ShieldCheck, Smartphone, User, Cloud, Lock, ZoomIn, X, LayoutGrid,
  ShoppingBag, Sliders, ShoppingCart, HelpCircle, Bot, ArrowUpRight, CheckCheck,
  Store, Cpu, Sparkle, Layers, Eye, TrendingUp
} from 'lucide-react';
import { CaseStudyProjectSnapshot, CaseStudyAdditionalTopics } from './CaseStudyFrameworkSections';

export default function ColumsproutCaseStudyView({ 
  onBack, 
  onNextProject, 
  allProjects = [], 
  currentId = 'columsprout', 
  onSwitchProject 
}) {
  const [activeModalScreen, setActiveModalScreen] = useState(null);
  const [brandTone, setBrandTone] = useState(75);
  const [selectedSize, setSelectedSize] = useState('M');
  const [humanHandoff, setHumanHandoff] = useState(false);

  // 3 Core Desktop Screens for Columsprout Backoffice Studio
  const desktopScreens = [
    {
      id: 'overview',
      title: 'Merchant Overview',
      url: 'app.columsprout.ai/overview',
      type: 'overview'
    },
    {
      id: 'studio',
      title: 'Agent Studio',
      url: 'app.columsprout.ai/agent-studio',
      type: 'studio'
    },
    {
      id: 'inbox',
      title: 'Support Inbox',
      url: 'app.columsprout.ai/inbox',
      type: 'inbox'
    }
  ];

  return (
    <div className="w-full bg-white text-zinc-900 font-sans selection:bg-[#423EC7] selection:text-white">
      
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
                href="https://columsprout.ai/"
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
            1. HERO / HEADER SECTION (Clean Hero without decorative squares or lines)
            ========================================================================= */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
            
            {/* Left Column: Project Info & CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight leading-[1.08]">
                  Columsprout AI
                </h1>
                
                <p className="text-base sm:text-lg font-bold text-zinc-800 tracking-tight">
                  Turning storefront conversations into confident purchases.
                </p>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal pt-1">
                  Designed from 0 to 1 as Founding Product Designer: bridging customer-facing conversational UI with a powerful merchant management studio to eliminate cart hesitation and automate high-touch product recommendations.
                </p>
              </div>

              {/* Pill tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['B2B SaaS', 'AI Commerce', '0 → 1 Product', 'Founding Designer'].map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-zinc-100/90 border border-zinc-200/80 text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Single CTA Button matching CEK, Tutoz, MK SKAB */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://columsprout.ai/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 text-sm font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>Explore Live Platform</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Center: Authentic Mockup Visual (Laptop + Phone) (4 cols) */}
            <div className="lg:col-span-4 relative flex flex-col items-center justify-center">
              <div className="relative select-none w-full max-w-[500px] 2xl:max-w-[580px] mx-auto flex items-center justify-center py-2">
                <img 
                  src="/assets/case-studies/columsprout/columsprout-hero-mockup-hd.webp" fetchpriority="high" decoding="async" 
                  alt="Columsprout AI Merchant Backoffice and Mobile Storefront Widget" 
                  className="w-full h-auto object-contain select-none drop-shadow-md transition-transform duration-300 hover:scale-[1.02] cursor-pointer rounded-2xl"
                  onClick={() => setActiveModalScreen({
                    title: 'Columsprout AI • Merchant Studio & Storefront Experience (Mockup*)',
                    url: 'columsprout.ai',
                    image: '/assets/case-studies/columsprout/columsprout-hero-mockup-hd.webp'
                  })}
                />
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-400 text-center font-normal tracking-tight px-2 max-w-sm">
                <span className="font-semibold text-zinc-500">* Note:</span> Representative mockup created for portfolio demonstration. Original production screens remain confidential under NDA.
              </p>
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
                  <div className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-purple-600 text-white flex items-center justify-center text-[9px] font-black shrink-0">FJ</span>
                    <span className="truncate">FigJam</span>
                  </div>

                  {/* Miro */}
                  <div className="flex items-center gap-2 px-2.5 py-2.5 rounded-xl border border-zinc-200/90 bg-white hover:border-zinc-300 transition-colors shadow-2xs min-w-0">
                    <span className="w-4 h-4 rounded-md bg-[#FFD02F] text-zinc-950 flex items-center justify-center text-[9px] font-black shrink-0">M</span>
                    <span className="truncate">Miro</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            2. PROJECT OVERVIEW & SCOPE (3 Top Cards - Clean Neutral Icon Palette)
            ========================================================================= */}
        <section id="overview" className="space-y-6 scroll-mt-24">
          <CaseStudyProjectSnapshot projectId="columsprout" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Project Overview */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Layers className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Project Overview</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Designed a two-sided AI commerce product — a merchant backoffice and an on-site storefront AI widget — to help brands deliver real-time, brand-aligned shopping assistance.
              </p>
            </div>

            {/* Card 2: Scope */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Target className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Scope</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                End-to-end product design from 0 to 1, including research, user journeys, information architecture, wireframes, high-fidelity UI, design system, testing, and iterations.
              </p>
            </div>

            {/* Card 3: Audience */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/80 shadow-xs space-y-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                <Users className="w-5 h-5 text-zinc-800" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-950">Audience</h3>
              <ul className="text-xs sm:text-sm text-zinc-600 space-y-1 font-normal">
                <li className="flex items-center gap-1.5">• D2C & eCommerce brand founders</li>
                <li className="flex items-center gap-1.5">• Shopify & WooCommerce merchants</li>
                <li className="flex items-center gap-1.5">• Growth & marketing heads</li>
                <li className="flex items-center gap-1.5">• End shoppers on brand storefronts</li>
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. CONTEXT & CHALLENGE (Section 01 in Graphic)
            ========================================================================= */}
        <section id="challenge" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              The Problem Space & Design Interventions
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Overcoming the traditional friction that causes online shoppers to abandon carts before checkout.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Big Statistic & Shopping Bag Doodle (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl p-7 sm:p-8 bg-gradient-to-br from-[#F6F5FF] via-white to-[#F0EFFE] border border-indigo-200/60 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-base sm:text-lg md:text-xl font-bold text-zinc-900 leading-snug">
                  Most first-time eCommerce visitors leave storefronts without purchasing because static FAQs and generic chatbots fail to offer proactive, contextual shopping guidance.
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  When shoppers have urgent doubts about sizing, materials, or compatibility right before checkout, sterile support ticket bots cause instant drop-off.
                </p>
              </div>

              {/* Shopping Bag Doodle Illustration */}
              <div className="flex items-center justify-center py-4">
                <img loading="lazy" decoding="async" 
                  src="/assets/case-studies/columsprout/shopping-bag-doodle-hd.webp" 
                  alt="Shopping bag doodle" 
                  className="w-32 h-auto object-contain select-none opacity-90"
                />
              </div>
            </div>

            {/* Right Column: 3 Design Intervention Cards (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              {/* Friction 1 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs space-y-2 hover:border-zinc-300 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                    <MessageSquare className="w-5 h-5 text-zinc-800" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950">Shopper questions unanswered</h4>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pl-13 font-normal">
                  Shoppers bounce when specific product questions (sizing, compatibility, ingredients) can't be answered in real-time.
                </p>
              </div>

              {/* Friction 2 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs space-y-2 hover:border-zinc-300 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                    <Bot className="w-5 h-5 text-zinc-800" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950">Merchant AI distrust</h4>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pl-13 font-normal">
                  Store founders distrust chatbots because most bots hallucinate discounts or provide robotic, brand-damaging replies.
                </p>
              </div>

              {/* Friction 3 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs space-y-2 hover:border-zinc-300 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-800 shrink-0">
                    <Sliders className="w-5 h-5 text-zinc-800" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950">Complex setup friction</h4>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pl-13 font-normal">
                  Existing enterprise AI tools require developer time, taking weeks to configure product catalogs and tone rules.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. USER RESEARCH (4 Audience Groups on Left + 2 Persona Crosshairs on Right)
            ========================================================================= */}
        <section id="research" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              User Personas & Empathy Profiles
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Direct insights collected through user interviews, contextual inquiries, and workflow analysis across both merchants and shoppers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: 4 Audience Groups (4 cols - Matching CEK & Tutoz Style) */}
            <div className="lg:col-span-4 space-y-3">
              {[
                { 
                  title: 'D2C Brand Founders', 
                  desc: 'Automating high-touch storefront sales & scaling revenue.',
                  icon: <Briefcase className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Shopify Merchants', 
                  desc: 'Instant catalog sync, zero-code setup & brand guardrails.',
                  icon: <Store className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Growth & Marketing Heads', 
                  desc: 'Measurable conversion lift and attributed sales tracking.',
                  icon: <TrendingUp className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                },
                { 
                  title: 'Storefront Shoppers', 
                  desc: 'Instant sizing, fit advice & real-time checkout reassurance.',
                  icon: <ShoppingBag className="w-6 h-6 text-zinc-900 shrink-0 stroke-[1.8]" />
                }
              ].map((grp, i) => (
                <div 
                  key={i} 
                  className="p-4 sm:p-4.5 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs flex items-center gap-4 transition-all hover:border-purple-300"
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
              
              {/* Persona 1: Elena Vance */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#F6F5FF] border border-zinc-200/90 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-zinc-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/columsprout/avatar-elena-hd.webp" 
                        alt="Elena Vance" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Elena Vance</h4>
                      <span className="text-xs font-semibold text-zinc-600 block">Founder & Head of Growth (D2C Apparel Brand)</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I need a proactive AI sales assistant that sounds like our brand and closes the sale on the spot."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs">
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
                        "How can we answer product questions faster?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Anxious about visitors bouncing without buying.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        A brand-aligned AI assistant with clear ROI and easy setup.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Rigid, generic chatbots and complex prompt tools.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Persona 2: Marcus Brody */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#F4FBF7] border border-zinc-200/90 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-zinc-200 shrink-0 flex items-center justify-center shadow-xs">
                      <img loading="lazy" decoding="async" 
                        src="/assets/case-studies/columsprout/avatar-marcus-hd.webp" 
                        alt="Marcus Brody" 
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-zinc-950">Marcus Brody</h4>
                      <span className="text-xs font-semibold text-zinc-600 block">First-Time Online Shopper (Home Office)</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-zinc-800 italic leading-snug">
                    "I just need to know if this standing desk fits two 27-inch monitors."
                  </p>
                </div>

                {/* 2x2 Empathy Matrix with Crosshair Lines */}
                <div className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs">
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
                        "Is this the right fit for my workspace?"
                      </p>
                    </div>

                    {/* Quadrant 2: Feels */}
                    <div className="space-y-1 pb-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Heart className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Feels</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Uncertain and wants a quick, clear answer.
                      </p>
                    </div>

                    {/* Quadrant 3: Needs */}
                    <div className="space-y-1 pt-3 pr-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Target className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Needs</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Instant, reliable product guidance and an easy path to checkout.
                      </p>
                    </div>

                    {/* Quadrant 4: Frustrations */}
                    <div className="space-y-1 pt-3 pl-2">
                      <div className="flex items-center gap-1.5 text-zinc-900 font-bold text-xs">
                        <Zap className="w-3.5 h-3.5 text-zinc-700 shrink-0" />
                        <span>Frustrations</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-zinc-600 leading-tight">
                        Waiting for email replies and slow, generic support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            5. DESIGN METHODS (7 Connected Circular Nodes Matching CEK & Tutoz)
            ========================================================================= */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              A Human-Centered, Product Design Process
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              A structured, iterative process from discovery to a scalable, test-validated experience for both merchants and shoppers.
            </p>
          </div>

          <div className="overflow-x-auto py-4">
            <div className="flex items-start justify-between min-w-[720px] gap-3 relative px-4">
              {/* Connecting Dotted Line */}
              <div className="absolute top-5 left-10 right-10 h-[2px] border-t-2 border-dotted border-zinc-300 -z-0" />

              {[
                { icon: <Search className="w-4 h-4 text-zinc-800" />, name: 'Discover', desc: 'Interviews & drop-off audits' },
                { icon: <Target className="w-4 h-4 text-zinc-800" />, name: 'Define', desc: 'Personas & trust guardrails' },
                { icon: <Lightbulb className="w-4 h-4 text-zinc-800" />, name: 'Ideate', desc: 'Conversational wireframes' },
                { icon: <Layout className="w-4 h-4 text-zinc-800" />, name: 'Wireframe', desc: 'Studio & widget hierarchy' },
                { icon: <Play className="w-4 h-4 text-zinc-800" />, name: 'Prototype', desc: 'Interactive chat flows' },
                { icon: <FlaskConical className="w-4 h-4 text-zinc-800" />, name: 'Test', desc: 'Shopper usability testing' },
                { icon: <RefreshCw className="w-4 h-4 text-zinc-800" />, name: 'Iterate', desc: 'Conversion optimization' },
              ].map((step, i) => (
                <div key={i} className="flex-1 flex flex-col items-center text-center relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-white border border-zinc-300 text-zinc-800 flex items-center justify-center shadow-xs hover:border-zinc-500 hover:scale-105 transition-all">
                    {step.icon}
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-zinc-950">{step.name}</div>
                  <p className="text-[11px] text-zinc-500 leading-tight max-w-[90px]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. USER JOURNEY & FLOWS (Section 04 in Graphic)
            ========================================================================= */}
        <section id="flows" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Core Experience Flows
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Mapping the end-to-end journeys for both merchant and shopper to ensure a seamless, conversion-focused experience.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#F6F5FF] border border-indigo-100 shadow-xs space-y-8">
            
            {/* Swimlane 1: Merchant Journey (Setup & Manage) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center text-xs font-bold shadow-2xs">
                  <Store className="w-4 h-4 text-zinc-800" />
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950">Merchant Journey (Setup & Manage)</h4>
                  <span className="text-xs text-zinc-500">From initial catalog sync to live performance monitoring</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-1">
                {[
                  { step: '01', title: 'Connect Store', sub: 'Shopify / WooCommerce 1-click sync' },
                  { step: '02', title: 'Set Brand Voice', sub: 'Tone, brand rules & safety guardrails' },
                  { step: '03', title: 'Configure Agent', sub: 'Behavior, products & discount thresholds' },
                  { step: '04', title: 'Publish', sub: 'Go live on store with instant embed' },
                  { step: '05', title: 'Review Conversations', sub: 'Store insights & attributed revenue' },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-2xs space-y-1 relative">
                    <span className="text-[10px] font-mono font-bold text-zinc-500">{item.step}</span>
                    <h5 className="text-xs sm:text-sm font-bold text-zinc-900">{item.title}</h5>
                    <p className="text-[11px] text-zinc-500 leading-tight">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Swimlane 2: Shopper Journey (On Storefront) */}
            <div className="space-y-3 pt-4 border-t border-purple-200/70">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center text-xs font-bold shadow-2xs">
                  <ShoppingBag className="w-4 h-4 text-zinc-800" />
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-950">Shopper Journey (On Storefront)</h4>
                  <span className="text-xs text-zinc-500">From product doubt to frictionless 1-tap cart checkout</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-1">
                {[
                  { step: '01', title: 'Browse', sub: 'Explore catalog & product pages' },
                  { step: '02', title: 'Ask AI', sub: 'Product, sizing, fit, compatibility' },
                  { step: '03', title: 'Compare Products', sub: 'Contextual SKU recommendations' },
                  { step: '04', title: 'Add to Cart', sub: '1-tap item selection inside chat' },
                  { step: '05', title: 'Checkout', sub: 'Frictionless order completion' },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-2xs space-y-1 relative">
                    <span className="text-[10px] font-mono font-bold text-zinc-500">{item.step}</span>
                    <h5 className="text-xs sm:text-sm font-bold text-zinc-900">{item.title}</h5>
                    <p className="text-[11px] text-zinc-500 leading-tight">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            7. DESIGN SYSTEM (Section 05 in Graphic)
            ========================================================================= */}
        <section id="design-system" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              A Scalable & Consistent Product Foundation
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              A unified design system built from the ground up to ensure consistency, speed, and scalability across the backoffice and storefront widget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1. Typography */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Typography</span>
              <div className="space-y-1">
                <span className="text-3xl font-black text-zinc-950 block">Aa</span>
                <span className="text-sm font-bold text-zinc-800 block">Montserrat / Open Sans</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed font-mono">
                Aa Bb Cc Dd Ee Ff Gg<br />Hh Ii Jj Kk Ll Mm
              </p>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Montserrat for high-impact headings and Open Sans for crisp conversational legibility.
              </p>
            </div>

            {/* 2. Color Palette */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Color Palette</span>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#423EC7] shadow-2xs" title="#423EC7 - Primary Brand Indigo" />
                <div className="w-9 h-9 rounded-xl bg-[#D6CFB6] shadow-2xs" title="#D6CFB6 - Secondary Warm Sand" />
                <div className="w-9 h-9 rounded-xl bg-[#0F0410] shadow-2xs" title="#0F0410 - Deep Cosmic Plum" />
                <div className="w-9 h-9 rounded-xl bg-[#F6F5FF] border border-[#423EC7]/20" title="#F6F5FF - Soft Lilac Surface" />
                <div className="w-9 h-9 rounded-xl bg-[#4F46E5] shadow-2xs" title="#4F46E5 - Accent Indigo" />
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Primary (#423EC7), Secondary Warm Sand (#D6CFB6), Deep Plum (#0F0410), Surface (#F6F5FF), and Accent (#4F46E5).
              </p>
            </div>

            {/* 3. Components */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Components</span>
              <div className="space-y-2">
                <button className="w-full py-2 px-3 rounded-xl bg-[#423EC7] text-white font-bold text-xs tracking-wider shadow-2xs hover:bg-[#3733A8] transition-colors cursor-pointer flex items-center justify-center gap-1.5">
                  <span>Primary Action</span>
                  <span>→</span>
                </button>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button className="flex-1 py-1.5 px-3 rounded-lg bg-[#D6CFB6] text-black font-semibold text-xs hover:bg-[#CFC9A8] transition-colors">
                    Secondary
                  </button>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-8 h-4.5 bg-zinc-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-3.5 after:after:w-3.5 after:transition-all peer-checked:bg-[#423EC7]"></div>
                  </label>
                </div>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">Micro-interactions tuned for merchant speed.</p>
            </div>

            {/* 4. Spacing (8pt scale) */}
            <div className="bg-white rounded-2xl p-6 border border-zinc-200/90 shadow-xs space-y-4">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">Spacing (8pt scale)</span>
              <div className="space-y-1.5">
                {[
                  { label: '8px', w: 'w-1/4', bg: 'bg-[#423EC7]/20' },
                  { label: '16px', w: 'w-2/4', bg: 'bg-[#423EC7]/40' },
                  { label: '24px', w: 'w-3/4', bg: 'bg-[#423EC7]/60' },
                  { label: '32px', w: 'w-full', bg: 'bg-[#423EC7]' },
                ].map((sp, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-zinc-600 font-mono">
                    <span className="w-7">{sp.label}</span>
                    <div className={`h-2 rounded-full ${sp.w} ${sp.bg}`} />
                  </div>
                ))}
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">Harmonic spatial grid for dense layouts.</p>
            </div>

          </div>
        </section>

        {/* =========================================================================
            8. KEY SCREENS & PRODUCT EXPERIENCE (Hidden for now as requested)
            ========================================================================= */}
        {false && (
        <section id="key-screens" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-950 tracking-tight">
              Key Screens & Product Experience
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
              Core merchant studio and storefront views designed to eliminate cart hesitation and streamline backoffice operations.
            </p>
          </div>

          {/* 3 Core Desktop Screens in 3-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {desktopScreens.map((screen) => (
              <div key={screen.id} className="space-y-3 group">
                
                {/* Desktop Browser Frame */}
                <div 
                  onClick={() => setActiveModalScreen(screen)}
                  className="rounded-2xl border border-zinc-200/90 overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group-hover:border-purple-400 flex flex-col"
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
                    <div className="flex items-center text-zinc-400 group-hover:text-purple-600 transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Browser Viewport with Authentic Screen Content */}
                  <div className="relative overflow-hidden bg-[#FAF5FF] p-4 min-h-[220px] flex flex-col justify-between select-none">
                    {screen.type === 'overview' && (
                      <div className="space-y-3 text-xs">
                        <div className="flex justify-between items-center pb-2 border-b border-purple-100">
                          <span className="font-bold text-zinc-900">Store Activity</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Live</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-center">
                          <div className="p-2 rounded-xl bg-white border border-purple-100">
                            <span className="text-[10px] text-zinc-400 block">Status</span>
                            <span className="font-black text-sm text-zinc-950">Active</span>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-purple-100">
                            <span className="text-[10px] text-zinc-400 block">Guidance</span>
                            <span className="font-black text-sm text-emerald-600">Assisted</span>
                          </div>
                        </div>
                        <div className="h-14 flex items-end justify-between gap-1 pt-2">
                          {[30, 45, 60, 50, 75, 65, 90, 80, 95].map((h, i) => (
                            <div key={i} className="flex-1 bg-[#423EC7] rounded-t-sm" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                      </div>
                    )}

                    {screen.type === 'studio' && (
                      <div className="space-y-3 text-xs">
                        <div className="flex justify-between items-center pb-2 border-b border-purple-100">
                          <span className="font-bold text-zinc-900">Brand Persona</span>
                          <span className="text-[10px] text-[#423EC7] font-semibold">{brandTone}% Friendly</span>
                        </div>
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={brandTone} 
                          onChange={(e) => setBrandTone(Number(e.target.value))}
                          className="w-full accent-[#423EC7] cursor-pointer"
                        />
                        <div className="p-2.5 rounded-xl bg-white border border-purple-100 text-[11px] text-zinc-600 leading-snug">
                          "Looking for waterproof shoes? The <strong className="text-[#423EC7]">Apex Rover</strong> runs true to size."
                        </div>
                        <div className="flex justify-between text-[10px] text-zinc-400 pt-1">
                          <span>Guardrails: Active</span>
                          <span className="text-emerald-600 font-bold">100% On-Brand</span>
                        </div>
                      </div>
                    )}

                    {screen.type === 'inbox' && (
                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between items-center pb-2 border-b border-purple-100">
                          <span className="font-bold text-zinc-900">Support Transcript</span>
                          <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold">Marcus B.</span>
                        </div>
                        <div className="bg-white p-2 rounded-xl border border-zinc-200 text-[11px]">
                          "Does this standing desk fit two 27-inch monitors?"
                        </div>
                        <div className="bg-[#EDE9FE] p-2 rounded-xl border border-purple-200 text-[11px] text-purple-950">
                          "Yes! The 48-inch desk supports up to dual 27in displays."
                        </div>
                        <div className="flex justify-between text-[10px] text-zinc-400 pt-1">
                          <span>Human Handoff: Ready</span>
                          <span className="text-purple-700 font-bold">1-Click Escalation</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Screen Title Only (No Sub-texts / Pills) */}
                <div className="pt-1">
                  <h4 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">{screen.title}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Storefront Mobile Responsiveness Showcase */}
          <div className="rounded-2xl border border-purple-100/90 bg-gradient-to-br from-[#FAF5FF] via-white to-purple-50/40 p-6 sm:p-8 lg:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Photorealistic Smartphone Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div 
                  onClick={() => setActiveModalScreen({ 
                    id: 'mobile', 
                    title: 'Storefront AI Assistant on Product Page', 
                    url: 'columsprout.ai (Storefront Widget View)', 
                    type: 'mobile-preview' 
                  })}
                  className="relative w-full max-w-[280px] sm:max-w-[305px] rounded-[44px] p-3.5 bg-zinc-950 shadow-2xl ring-1 ring-zinc-700/50 cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
                >
                  {/* Dynamic Island Pill */}
                  <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-20 flex items-center justify-between px-2.5 shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 ring-1 ring-zinc-800" />
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-950/60" />
                  </div>

                  {/* Phone Screen Container */}
                  <div className="relative rounded-[32px] overflow-hidden bg-white border border-zinc-800 shadow-inner p-4 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-[#423EC7] text-white flex items-center justify-center font-bold text-[10px]">
                          AI
                        </div>
                        <span className="text-xs font-bold text-zinc-900">Trendy Assistant</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>

                    <div className="bg-zinc-100 p-2.5 rounded-2xl rounded-tr-xs text-[11px] text-zinc-800 ml-auto max-w-[85%] font-medium">
                      "I'm 5ft 11in, 175 lbs. Which hoodie size should I pick?"
                    </div>

                    <div className="bg-[#F6F5FF] p-2.5 rounded-2xl rounded-tl-xs text-[11px] text-zinc-900 border border-indigo-100 space-y-2">
                      <p>
                        Based on your build, <strong>Size Large</strong> will give you a comfortable relaxed streetwear fit.
                      </p>
                      <div className="p-2 bg-white rounded-xl border border-indigo-100 space-y-1.5">
                        <div className="flex justify-between items-center text-[10px] font-bold">
                          <span>Heavyweight Fleece</span>
                          <span className="text-[#423EC7]">$98</span>
                        </div>
                        <button className="w-full py-1.5 rounded-lg bg-[#423EC7] text-white text-[10px] font-bold">
                          Add to Cart (L)
                        </button>
                      </div>
                    </div>

                    <div className="w-full py-1.5 px-2 bg-zinc-50 border border-zinc-200 rounded-xl text-[10px] text-zinc-400">
                      Ask about sizing, materials...
                    </div>
                  </div>

                  {/* Bottom Home Indicator Bar */}
                  <div className="w-24 h-1 bg-zinc-600 rounded-full mx-auto mt-2.5 mb-0.5" />
                </div>
              </div>

              {/* Right Column: Storefront & Mobile UX Decisions */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-xs font-bold tracking-wide border border-zinc-200">
                    <Smartphone className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Storefront Conversational UI</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 tracking-tight">
                    On-Site Shopper Assistance & 1-Tap Cart
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    Designed to bridge the gap between static product detail pages and human sales associates. The conversational widget triggers contextually, answering sizing, fabric care, and compatibility doubts with instant 1-tap cart additions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5 shadow-2xs">
                    <span className="font-bold text-zinc-900 text-sm block">Contextual Triggers</span>
                    <p className="text-xs text-zinc-600">Engages only when shoppers show hesitation, never blocking product images.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-zinc-200/80 space-y-1.5 shadow-2xs">
                    <span className="font-bold text-zinc-900 text-sm block">In-Chat Cart Additions</span>
                    <p className="text-xs text-zinc-600">Shoppers select variant and size directly inside the chat stream without page reloads.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
        )}

        {/* =========================================================================
            9. KEY IMPROVEMENTS & OUTCOMES (4 Cards Matching CEK, Tutoz & MK SKAB)
            ========================================================================= */}
        <section id="outcomes" className="space-y-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
              Key Improvements & Outcomes
            </span>
            <p className="text-sm sm:text-base text-zinc-700 font-semibold">
              Interaction and product experience improvements delivered across the platform
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Item 1: Calm UI */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-2.5 shadow-2xs hover:border-zinc-300 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                <LayoutGrid className="w-5 h-5 text-zinc-800" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Calm Merchant UI</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                A clean, focused backoffice streamlining merchant onboarding and setup with zero code.
              </p>
            </div>

            {/* Item 2: Brand-Safe Controls */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-2.5 shadow-2xs hover:border-zinc-300 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-zinc-800" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Brand-Safe AI Controls</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Tone tuning, discount guardrails, and validation sandboxes designed to keep AI replies on-brand.
              </p>
            </div>

            {/* Item 3: Non-Intrusive Assistance */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-2.5 shadow-2xs hover:border-zinc-300 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5 text-zinc-800" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Non-Intrusive Assistant</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Lightweight widget that triggers contextually without obstructing product photography.
              </p>
            </div>

            {/* Item 4: Guided Purchase Confidence */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/90 space-y-2.5 shadow-2xs hover:border-zinc-300 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-zinc-800" />
              </div>
              <h5 className="text-sm sm:text-base font-bold text-zinc-950">Guided Purchase Confidence</h5>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                Helps shoppers resolve sizing and compatibility doubts directly inside the product journey.
              </p>
            </div>
          </div>
        </section>

        <CaseStudyAdditionalTopics projectId="columsprout" />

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
                  What building Columsprout AI reinforced about two-sided product ecosystems.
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
            <div className="lg:col-span-8 bg-[#F6F5FF] rounded-2xl p-6 sm:p-8 md:p-10 border border-indigo-100 shadow-xs space-y-6 relative">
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
                  Reflections & Key Learnings
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>End-to-end ownership of a two-sided product taught me how to balance merchant configurability with a simple, helpful shopper experience.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Building the design system early enabled faster iteration, team alignment, and a scalable foundation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-zinc-950 font-bold shrink-0 mt-0.5">✔</span>
                  <span>Continuous testing with both merchants and shoppers was critical to refine trust, clarity, and usability.</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

      </div>

      {/* Lightbox Modal for Screen Preview */}
      {activeModalScreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 transition-all"
          onClick={() => setActiveModalScreen(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-zinc-700/30 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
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

            <div className="overflow-auto flex-1 bg-zinc-950/5 p-4 sm:p-6 flex items-center justify-center">
              {activeModalScreen.image ? (
                <img 
                  src={activeModalScreen.image} 
                  alt={activeModalScreen.title} 
                  className="max-h-[76vh] w-auto max-w-full object-contain rounded-2xl shadow-xl border border-zinc-200"
                />
              ) : (
                <div className="p-8 text-center space-y-2">
                  <Monitor className="w-12 h-12 text-[#423EC7] mx-auto" />
                  <div className="text-sm font-bold text-zinc-900">{activeModalScreen.title}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
