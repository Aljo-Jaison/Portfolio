import React, { useState } from 'react';
import { 
  Sparkles, Camera, MessageSquare, Send, CheckCircle2, ChevronDown, ChevronUp, 
  Flame, Trophy, BookOpen, Layers, ExternalLink, ArrowRight, ShieldCheck, 
  ShoppingCart, Sliders, TrendingUp, Search, Bell, Download, Clock, Star, RefreshCw, FileText
} from 'lucide-react';

export default function CaseStudyScreenMockup({ mockupType, project }) {
  const [expandedStep, setExpandedStep] = useState(1);
  const [isCopied, setIsCopied] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [brandTone, setBrandTone] = useState(70);
  const [selectedSize, setSelectedSize] = useState('M');
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeNoticeCategory, setActiveNoticeCategory] = useState('All');

  // Device Frame Helpers:
  // Mobile Frame (used for Tutoz)
  const MobileDeviceFrame = ({ children, screenTitle }) => (
    <div className="w-full max-w-[340px] sm:max-w-[360px] mx-auto bg-zinc-950 text-white rounded-[40px] p-3 sm:p-3.5 shadow-2xl border-[6px] border-zinc-800 font-sans select-none relative overflow-hidden">
      {/* Speaker / Dynamic Island */}
      <div className="w-24 h-4 bg-zinc-900 rounded-full mx-auto mb-2 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-zinc-800 mr-2" />
        <div className="w-8 h-1.5 bg-zinc-800 rounded-full" />
      </div>
      {/* Screen Title Indicator */}
      {screenTitle && (
        <div className="text-center pb-2 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          {screenTitle}
        </div>
      )}
      {children}
      {/* Home Indicator Bar */}
      <div className="w-28 h-1 bg-zinc-700 rounded-full mx-auto mt-3" />
    </div>
  );

  // Desktop Browser Frame (used for Columsprout, CEK, MK SKAB)
  const DesktopBrowserFrame = ({ children, url, windowTitle }) => (
    <div className="w-full bg-zinc-950 text-white rounded-2xl shadow-2xl border border-zinc-800 font-sans select-none overflow-hidden">
      {/* Browser Chrome Top Bar */}
      <div className="bg-zinc-900/90 px-4 py-2.5 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="text-[11px] font-medium text-zinc-400 ml-2 hidden sm:inline">{windowTitle}</span>
        </div>
        <div className="bg-zinc-950 px-3 py-1 rounded-md text-[10px] font-mono text-zinc-400 border border-zinc-800 flex items-center gap-1.5">
          <span className="text-emerald-400">https://</span>
          <span>{url}</span>
        </div>
      </div>
      <div className="p-4 sm:p-6 bg-zinc-950">
        {children}
      </div>
    </div>
  );

  // 1. TUTOZ: Splash & Onboarding
  if (mockupType === 'tutoz-splash') {
    return (
      <MobileDeviceFrame screenTitle="01 • Splash & Onboarding Screen">
        <div className="p-4 text-center space-y-4 bg-gradient-to-b from-sky-950/60 via-zinc-950 to-zinc-950 rounded-2xl border border-sky-500/20">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/20 border border-sky-400/40 mx-auto flex items-center justify-center mt-2">
            <span className="text-xl font-black text-sky-400 font-mono">Tz</span>
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-black text-white">Tutoz AI</h4>
            <p className="text-[11px] text-sky-300 font-medium">Where every doubt leads to discovery.</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-left space-y-2">
            <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Rapid Setup (Step 1 of 2)</div>
            <p className="text-xs font-semibold text-white">Select your target competitive exam:</p>
            <div className="space-y-1.5">
              <div className="p-2.5 rounded-lg bg-sky-600 text-white font-bold text-xs flex items-center justify-between shadow-xs">
                <span>JEE (Main & Advanced)</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-800 text-zinc-300 font-medium text-xs">NEET Medical UG</div>
              <div className="p-2.5 rounded-lg bg-zinc-800 text-zinc-300 font-medium text-xs">CBSE 11th & 12th Board</div>
            </div>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-md shadow-sky-500/20">
            Start Doubt Solving Free →
          </button>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 2. TUTOZ: Home Dashboard
  if (mockupType === 'tutoz-home') {
    return (
      <MobileDeviceFrame screenTitle="02 • Personalized Home Hub">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-center justify-between px-1">
            <div>
              <div className="text-[10px] text-zinc-400 font-medium">Welcome back,</div>
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <span>Aarav Sharma</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono">JEE '27</span>
              </div>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-amber-400 font-bold text-xs">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              <span>7 Days</span>
            </div>
          </div>

          {/* Quick Search */}
          <div className="bg-zinc-900 p-3 rounded-2xl border border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
            <span>Ask any math or physics doubt...</span>
            <div className="flex items-center gap-1.5">
              <span className="p-1.5 rounded-lg bg-zinc-800 text-sky-400"><Camera className="w-3.5 h-3.5" /></span>
              <span className="p-1.5 rounded-lg bg-zinc-800 text-amber-400"><Search className="w-3.5 h-3.5" /></span>
            </div>
          </div>

          {/* Subject Mastery */}
          <div className="space-y-1.5 pt-1">
            <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-1">Syllabus Mastery</div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 space-y-1">
                <div className="text-amber-400 font-bold text-[10px]">Physics</div>
                <div className="text-sm font-extrabold text-white">84%</div>
                <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full w-[84%]" />
                </div>
              </div>
              <div className="bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 space-y-1">
                <div className="text-sky-400 font-bold text-[10px]">Chemistry</div>
                <div className="text-sm font-extrabold text-white">76%</div>
                <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-sky-400 h-full w-[76%]" />
                </div>
              </div>
              <div className="bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 space-y-1">
                <div className="text-emerald-400 font-bold text-[10px]">Math</div>
                <div className="text-sm font-extrabold text-white">92%</div>
                <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[92%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Solved Card */}
          <div className="bg-zinc-900/70 p-3 rounded-2xl border border-zinc-800 space-y-1.5">
            <div className="text-[10px] text-zinc-400 font-bold uppercase">Recent Solved Derivation</div>
            <div className="text-xs text-zinc-200 font-medium">Integration by parts of e^x · sin(x) dx</div>
            <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
              <span className="text-emerald-400 font-semibold">Verified Solution</span>
              <span className="text-sky-400 font-semibold">Review Steps →</span>
            </div>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 3. TUTOZ: AI Socratic Chat & Doubt Solver
  if (mockupType === 'tutoz-chat') {
    return (
      <MobileDeviceFrame screenTitle="03 • AI Socratic Doubt Chat">
        <div className="space-y-3">
          {/* Doubt Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2 text-xs px-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold text-zinc-200">Tutoz Socratic Tutor</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 font-mono">IIT-PKD Engine</span>
          </div>

          {/* User Bubble */}
          <div className="bg-sky-600 text-white p-3 rounded-2xl rounded-tr-xs text-xs space-y-1 ml-auto max-w-[92%]">
            <div className="text-[9px] text-sky-200 font-bold uppercase">Physics • JEE Advanced</div>
            <p className="font-medium">"Find the electric field at distance r on axis of a uniformly charged ring of radius R and charge Q."</p>
          </div>

          {/* Socratic Step 1 */}
          <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-800 space-y-1.5 text-xs">
            <div 
              onClick={() => setExpandedStep(expandedStep === 1 ? 0 : 1)}
              className="flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2 font-bold text-sky-300">
                <span className="w-4 h-4 rounded-full bg-sky-500/20 flex items-center justify-center text-[10px]">1</span>
                <span>Element Charge & Symmetry</span>
              </div>
              {expandedStep === 1 ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
            </div>
            {expandedStep === 1 && (
              <div className="text-zinc-300 text-[11px] pt-1 border-t border-zinc-800 space-y-1 leading-relaxed">
                <p>Divide the ring into small elements of charge <span className="font-mono text-amber-300">dq = (Q / 2πR) ds</span>.</p>
                <p className="text-zinc-400">By circular symmetry, the perpendicular components cancel out completely. Only axial components sum up.</p>
              </div>
            )}
          </div>

          {/* Socratic Step 2 */}
          <div className="bg-zinc-900 rounded-xl p-3 border border-zinc-800 space-y-1.5 text-xs">
            <div 
              onClick={() => setExpandedStep(expandedStep === 2 ? 0 : 2)}
              className="flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2 font-bold text-sky-300">
                <span className="w-4 h-4 rounded-full bg-sky-500/20 flex items-center justify-center text-[10px]">2</span>
                <span>Axial Integration & Final Formula</span>
              </div>
              {expandedStep === 2 ? <ChevronUp className="w-3.5 h-3.5 text-zinc-400" /> : <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />}
            </div>
            {expandedStep === 2 && (
              <div className="text-zinc-300 text-[11px] pt-1 border-t border-zinc-800 space-y-1.5 leading-relaxed">
                <div className="p-2 rounded bg-zinc-950 font-mono text-center text-emerald-400 text-xs border border-zinc-800">
                  E = (1 / 4πε₀) · (Q · r) / (R² + r²)^(3/2)
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                  <span>At center (r = 0), E = 0</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Action Chips */}
          <div className="flex items-center gap-2 pt-0.5">
            <button 
              onClick={() => setIsCopied(true)}
              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[10px] font-medium border border-zinc-800 inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3 h-3 text-sky-400" />
              <span>{isCopied ? 'Saved to Notebook ✓' : 'Save to Notebook'}</span>
            </button>
            <span className="text-[10px] text-zinc-500 font-mono">LaTeX Render Active</span>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 4. TUTOZ: Image Search / Formula Scan
  if (mockupType === 'tutoz-scan') {
    return (
      <MobileDeviceFrame screenTitle="04 • Multimodal Formula Scan">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs px-1 border-b border-zinc-800 pb-2">
            <span className="font-semibold text-zinc-200">Camera OCR Viewfinder</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">Loupe Active</span>
          </div>

          <div className="relative rounded-2xl bg-zinc-900 border border-zinc-800 p-3 aspect-[4/3] flex flex-col justify-between overflow-hidden">
            <div className="space-y-1 opacity-25 font-mono text-[9px] text-zinc-400 select-none">
              <p>Section 4.2 • Gauss's Law in Differential Form</p>
              <p>∇ · E = ρ / ε₀ where ρ is free volume charge density</p>
              <p>Applying divergence theorem over arbitrary closed volume V...</p>
            </div>

            {/* Auto-Crop Frame */}
            <div className="absolute inset-x-5 inset-y-5 rounded-xl border-2 border-dashed border-sky-400 bg-sky-500/10 flex flex-col justify-between p-2">
              <div className="flex justify-between">
                <span className="w-2.5 h-2.5 border-t-2 border-l-2 border-sky-300" />
                <span className="w-2.5 h-2.5 border-t-2 border-r-2 border-sky-300" />
              </div>
              <div className="bg-zinc-950/90 p-2 rounded-lg border border-sky-400/40 text-center space-y-0.5">
                <div className="text-[9px] text-amber-400 font-bold">Detected Formula:</div>
                <div className="font-mono text-xs text-white">∮ E · dA = Q_enclosed / ε₀</div>
              </div>
              <div className="flex justify-between">
                <span className="w-2.5 h-2.5 border-b-2 border-l-2 border-sky-300" />
                <span className="w-2.5 h-2.5 border-b-2 border-r-2 border-sky-300" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-1">
            <button className="px-3.5 py-1.5 rounded-xl bg-zinc-900 text-xs font-semibold text-zinc-300 border border-zinc-800">
              Retake
            </button>
            <button className="px-4 py-1.5 rounded-xl bg-sky-500 text-xs font-bold text-white shadow-sm">
              Solve with AI →
            </button>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 5. TUTOZ: Subjects & Curriculum Hub
  if (mockupType === 'tutoz-subjects') {
    return (
      <MobileDeviceFrame screenTitle="05 • Subjects Taxonomy">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between pb-1 border-b border-zinc-800 text-xs px-1">
            <span className="font-bold text-zinc-200">STEM Curriculum Directory</span>
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 text-[10px] font-mono">CBSE / JEE</span>
          </div>
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-amber-300">Physics: Mechanics & Waves</div>
                <div className="text-[10px] text-zinc-400">14 Chapters • 420 Concept Doubts</div>
              </div>
              <span className="text-xs font-bold text-amber-400">View →</span>
            </div>
            <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-sky-300">Chemistry: Organic Reactions</div>
                <div className="text-[10px] text-zinc-400">18 Chapters • Reaction Maps</div>
              </div>
              <span className="text-xs font-bold text-sky-400">View →</span>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-emerald-300">Mathematics: Integral Calculus</div>
                <div className="text-[10px] text-zinc-400">12 Chapters • Formula Sheets</div>
              </div>
              <span className="text-xs font-bold text-emerald-400">View →</span>
            </div>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 6. TUTOZ: Leaderboard & Gamification
  if (mockupType === 'tutoz-leaderboard') {
    return (
      <MobileDeviceFrame screenTitle="06 • Scholar Leaderboard">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-zinc-800 text-xs px-1">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 fill-amber-400" />
              <span>Weekly Scholar Sprint</span>
            </span>
            <span className="text-[10px] text-zinc-400">Resets in 2d</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-1 items-end">
            <div className="bg-zinc-900 p-2 rounded-xl border border-zinc-800 space-y-1">
              <div className="w-7 h-7 rounded-full bg-zinc-800 mx-auto flex items-center justify-center text-xs font-bold text-zinc-300">2</div>
              <div className="text-[10px] font-bold text-zinc-200">Rohit S.</div>
              <div className="text-[9px] text-sky-400 font-mono">1,420 pts</div>
            </div>
            <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/40 space-y-1 transform -translate-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-500 mx-auto flex items-center justify-center text-xs font-bold text-zinc-950">1</div>
              <div className="text-[10px] font-extrabold text-amber-300">Priya M.</div>
              <div className="text-[9px] text-amber-400 font-mono">1,890 pts</div>
            </div>
            <div className="bg-zinc-900 p-2 rounded-xl border border-zinc-800 space-y-1">
              <div className="w-7 h-7 rounded-full bg-zinc-800 mx-auto flex items-center justify-center text-xs font-bold text-zinc-300">3</div>
              <div className="text-[10px] font-bold text-zinc-200">Dev K.</div>
              <div className="text-[9px] text-emerald-400 font-mono">1,310 pts</div>
            </div>
          </div>

          <div className="bg-sky-950/60 border border-sky-500/30 p-2.5 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center text-[10px] font-bold">#7</span>
              <span className="font-semibold text-white">Aarav (You)</span>
            </div>
            <span className="font-mono text-sky-300 font-bold">1,140 pts</span>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // 7. TUTOZ: Smart Digital Notebooks
  if (mockupType === 'tutoz-notebooks') {
    return (
      <MobileDeviceFrame screenTitle="07 • Smart Digital Notebook">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between pb-1 border-b border-zinc-800 text-xs px-1">
            <span className="font-bold text-zinc-200 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              <span>Revision Scrapbook</span>
            </span>
            <span className="text-[10px] text-zinc-400">18 Saved Doubts</span>
          </div>
          <div className="space-y-2">
            <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">Physics • Mechanics</span>
                <span className="text-zinc-400">Review: Tomorrow</span>
              </div>
              <div className="text-xs font-semibold text-zinc-200">Coriolis Acceleration Formula</div>
              <div className="text-[11px] font-mono text-sky-400">a_cor = 2 · (ω × v_rel)</div>
            </div>
            <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">Math • Calculus</span>
                <span className="text-zinc-400">Review: In 3 days</span>
              </div>
              <div className="text-xs font-semibold text-zinc-200">Integration by Partial Fractions Type 3</div>
              <div className="text-[11px] font-mono text-emerald-400">∫ (Px + Q) / (ax² + bx + c) dx</div>
            </div>
          </div>
        </div>
      </MobileDeviceFrame>
    );
  }

  // COLUMSPROUT: Backoffice Studio
  if (mockupType === 'columsprout-studio') {
    return (
      <DesktopBrowserFrame url="app.columsprout.ai/agent-studio" windowTitle="Columsprout AI • Merchant Backoffice Studio">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-zinc-800 gap-2">
            <div>
              <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">Agent Configuration</div>
              <h4 className="text-base font-bold text-white">Brand Voice Personality & Guardrail Rules</h4>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold flex items-center gap-1.5 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live on Shopify Store
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
              <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                <span>Brand Tone Slider</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Playful & Direct</span>
                  <span className="text-indigo-400 font-bold">{brandTone}% Luxury</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={brandTone} 
                  onChange={(e) => setBrandTone(Number(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer" 
                />
              </div>
              <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-xs text-zinc-300 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-indigo-300">Shopify Product Catalog</div>
                  <div className="text-[10px] text-zinc-400">2,410 Active SKUs Synced</div>
                </div>
                <RefreshCw className="w-4 h-4 text-indigo-400" />
              </div>
            </div>

            <div className="space-y-2 bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Interactive Test Sandbox</span>
                </div>
                <div className="bg-zinc-800 text-zinc-300 p-2.5 rounded-xl text-xs leading-relaxed">
                  "Hi! Looking for our waterproof trail running shoes? The <span className="text-indigo-300 font-semibold">Apex Rover V2</span> features Gore-Tex and runs true to size. Would you like to check sizes?"
                </div>
              </div>
              <div className="pt-2 border-t border-zinc-800 text-[10px] text-zinc-400 flex items-center justify-between">
                <span>Latency: 480ms</span>
                <span className="text-emerald-400 font-semibold">Guardrails Enforced ✓</span>
              </div>
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // COLUMSPROUT: On-Site Storefront Widget
  if (mockupType === 'columsprout-widget') {
    return (
      <div className="w-full max-w-sm mx-auto bg-white text-zinc-900 rounded-[28px] p-4 shadow-2xl border border-zinc-200 font-sans select-none space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              AI
            </div>
            <div>
              <div className="text-xs font-bold text-zinc-900">Emma • Storefront Stylist</div>
              <div className="text-[10px] text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Instant Response
              </div>
            </div>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
            Columsprout
          </span>
        </div>

        <div className="text-xs space-y-2">
          <div className="bg-zinc-100 text-zinc-700 p-2.5 rounded-2xl rounded-tr-xs ml-auto max-w-[85%] text-right font-medium">
            "I need a rain jacket for hiking in 10°C weather that isn't too heavy."
          </div>

          <div className="bg-indigo-50 text-indigo-950 p-3 rounded-2xl rounded-tl-xs max-w-[95%] space-y-2">
            <p className="leading-relaxed">
              Based on your climate, I recommend the <strong>Ultralight Stormshell</strong>. It has pit-zips for breathability and weighs only 280g.
            </p>

            <div className="bg-white rounded-xl p-3 border border-indigo-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-zinc-950">Ultralight Stormshell</div>
                  <div className="text-[11px] font-bold text-indigo-600">$148.00</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">In Stock</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[10px] text-zinc-500">Size:</span>
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                      selectedSize === size 
                        ? 'bg-zinc-950 text-white' 
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setAddedToCart(true)}
                className={`w-full py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  addedToCart
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                }`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>{addedToCart ? 'Added to Cart ✓' : 'Add Size ' + selectedSize + ' to Cart'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-zinc-400 text-center pt-1 border-t border-zinc-100">
          Powered by Columsprout On-Site Storefront Engine
        </div>
      </div>
    );
  }

  // COLUMSPROUT: Conversion & Attribution Analytics
  if (mockupType === 'columsprout-analytics') {
    return (
      <DesktopBrowserFrame url="app.columsprout.ai/attribution" windowTitle="Attribution & Conversion Analytics Suite">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-zinc-800 gap-2">
            <div>
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Revenue Attribution Model</div>
              <h4 className="text-base font-bold text-white">Monthly AI-Assisted Sales Performance</h4>
            </div>
            <span className="text-xs text-zinc-400">Cohort: Pilot D2C Brands</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 space-y-1">
              <div className="text-[10px] text-zinc-400 font-semibold">Total Assisted Revenue</div>
              <div className="text-xl font-extrabold text-white flex items-center gap-1.5">
                <span>$48,920</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-[10px] text-emerald-400">Direct sales attribution</div>
            </div>
            <div className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 space-y-1">
              <div className="text-[10px] text-zinc-400 font-semibold">Assisted Orders</div>
              <div className="text-xl font-extrabold text-white">412 orders</div>
              <div className="text-[10px] text-zinc-400">Avg cart: $118.70</div>
            </div>
            <div className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 space-y-1">
              <div className="text-[10px] text-zinc-400 font-semibold">Autonomous Resolution</div>
              <div className="text-xl font-extrabold text-indigo-400">89.2%</div>
              <div className="text-[10px] text-zinc-400">Zero human intervention</div>
            </div>
          </div>

          <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-800 space-y-2 text-xs">
            <div className="flex justify-between text-zinc-300">
              <span>Widget Interactions (8,420) → Carts Injected (1,140) → Orders (412)</span>
              <span className="font-bold text-emerald-400">36.1% Funnel Conversion</span>
            </div>
            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden flex">
              <div className="bg-indigo-500 h-full w-[65%]" />
              <div className="bg-emerald-500 h-full w-[35%]" />
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // COLUMSPROUT: Unified Support Inbox
  if (mockupType === 'columsprout-inbox') {
    return (
      <DesktopBrowserFrame url="app.columsprout.ai/live-inbox" windowTitle="Unified Support & Transcript Inbox">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-xs">
            <span className="font-bold text-white">Live Conversations & Human Escalation</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px]">3 Active Sessions</span>
          </div>
          <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-white flex items-center gap-2">
                <span>Shopper #4910</span>
                <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">High Intent • Cart: $220</span>
              </div>
              <div className="text-[11px] text-zinc-400">Viewing SKU: Apex Trail Running Pack</div>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer">
              Take Over Chat
            </button>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // CEK: Campus Portal Home
  if (mockupType === 'cek-home') {
    return (
      <DesktopBrowserFrame url="ceknpy.vercel.app" windowTitle="College of Engineering Karunagappally | Official Portal">
        <div className="space-y-3">
          <div className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5" />
              <span>B.Tech Semester Exam Time Table & Hall Tickets Released</span>
            </div>
            <span className="underline text-[10px] cursor-pointer">View Notice →</span>
          </div>
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
            <div>
              <div className="text-xs font-black text-emerald-400 tracking-tight">COLLEGE OF ENGINEERING KARUNAGAPPALLY</div>
              <div className="text-[10px] text-zinc-400">IHRD • Govt. of Kerala • Affiliated to APJ Abdul Kalam Tech University</div>
            </div>
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 font-bold text-[10px]">NBA Accredited</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 transition-colors">
              <div className="font-bold text-white">Admissions</div>
              <div className="text-[10px] text-zinc-400">KEAM '26 Portal</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 transition-colors">
              <div className="font-bold text-white">Student Portal</div>
              <div className="text-[10px] text-zinc-400">KTU Login & Fees</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 transition-colors">
              <div className="font-bold text-white">Placements</div>
              <div className="text-[10px] text-zinc-400">92% Record Stats</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500 transition-colors">
              <div className="font-bold text-white">Tenders</div>
              <div className="text-[10px] text-zinc-400">e-Procurement</div>
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // CEK: Notices & Government Tenders Hub
  if (mockupType === 'cek-notices') {
    return (
      <DesktopBrowserFrame url="ceknpy.vercel.app/notices-tenders" windowTitle="Notice Board & Government Tenders Hub">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-xs">
            <h5 className="font-bold text-sm text-white">Official Notice & Tender Clearinghouse</h5>
            <div className="flex gap-1">
              {['All', 'Academics', 'Tenders'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveNoticeCategory(cat)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                    activeNoticeCategory === cat ? 'bg-emerald-600 text-white' : 'bg-zinc-900 text-zinc-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-white">Tender #CEK/LAB/2026/04: High Performance Computing Lab Servers</div>
                <div className="text-[10px] text-zinc-400">Issued: Nov 2026 • Closes: Dec 15, 2026</div>
              </div>
              <button className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center gap-1 border border-emerald-500/30">
                <Download className="w-3.5 h-3.5" /> PDF Preview
              </button>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
              <div>
                <div className="font-bold text-white">KTU B.Tech S5 & S7 Practical Examination Timetable</div>
                <div className="text-[10px] text-zinc-400">Department of Computer Science & Engineering</div>
              </div>
              <button className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center gap-1 border border-emerald-500/30">
                <Download className="w-3.5 h-3.5" /> PDF Preview
              </button>
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // CEK: Departments Directory
  if (mockupType === 'cek-departments') {
    return (
      <DesktopBrowserFrame url="ceknpy.vercel.app/departments/cse" windowTitle="Academic Department Directories & Labs">
        <div className="space-y-3">
          <div className="text-sm font-bold text-white pb-2 border-b border-zinc-800">
            Department of Computer Science & Engineering
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
              <div className="font-bold text-emerald-400">Faculty & Research Publications</div>
              <p className="text-[11px] text-zinc-400">18 Full-time faculty, 6 Ph.D holders, 32 international research publications.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
              <div className="font-bold text-sky-400">Advanced Laboratories & Infrastructure</div>
              <p className="text-[11px] text-zinc-400">AI & Cloud Computing Lab, IoT Hardware Systems Lab, High-Speed Cisco Network.</p>
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // MK SKAB: Corporate Home
  if (mockupType === 'mkskab-home') {
    return (
      <DesktopBrowserFrame url="www.mkskab.com" windowTitle="MK SKAB General Constructions | Saudi Arabia">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F9B706]">MK SKAB CONSTRUCTIONS</span>
              <span className="text-[10px] text-zinc-400">Riyadh, Saudi Arabia</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#FEF3C6]/10 text-[#F9B706] font-mono text-[10px]">
              Hotline: +966 53 699 0630
            </span>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-[#0A2643] to-[#103B66] border border-[#2D87D9]/30 space-y-2">
            <div className="text-[10px] text-[#F9B706] font-bold uppercase tracking-widest">
              Building Excellence • Delivering Trust
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              BUILDING TOMORROW, TOGETHER.
            </h4>
            <p className="text-xs text-zinc-300 leading-relaxed">
              High-grade industrial engineering, heavy machinery rental fleets, and turnaround maintenance across KSA.
            </p>
            <div className="flex gap-2 pt-1">
              <button className="px-3.5 py-1.5 rounded-lg bg-[#F9B706] text-[#0A2643] font-bold text-xs hover:bg-[#D89B05]">
                Explore Our Services
              </button>
              <button className="px-3.5 py-1.5 rounded-lg bg-transparent text-white font-semibold text-xs border border-white/60">
                Get A Quote
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center text-[10px] text-zinc-400">
            <div className="p-1.5 rounded bg-zinc-900">Safety First</div>
            <div className="p-1.5 rounded bg-zinc-900">Quality Assured</div>
            <div className="p-1.5 rounded bg-zinc-900">On Time Delivery</div>
            <div className="p-1.5 rounded bg-zinc-900">Client Trust</div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // MK SKAB: Heavy Equipment Fleet
  if (mockupType === 'mkskab-fleet') {
    return (
      <DesktopBrowserFrame url="www.mkskab.com/heavy-equipment" windowTitle="Heavy Equipment Fleet & Machinery Catalog">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 text-xs">
            <span className="font-bold text-white">Heavy Machinery Fleet Directory</span>
            <span className="text-[10px] text-[#F9B706] font-semibold">Instant Quote Dispatch</span>
          </div>

          <div className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 space-y-2.5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-bold text-white">Tadano 100-Ton Hydraulic Mobile Crane</div>
                <div className="text-[10px] text-zinc-400">Heavy Lifting • Telescopic Boom: 52m</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px]">
                Available in Riyadh
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] text-zinc-300 bg-zinc-950 p-2 rounded-lg border border-zinc-800">
              <div>Max Capacity: <span className="text-[#F9B706] font-bold">100 Ton</span></div>
              <div>Max Boom: <span className="text-[#F9B706] font-bold">52.0 m</span></div>
              <div>Cert: <span className="text-emerald-400 font-bold">Aramco Valid</span></div>
            </div>

            <button className="w-full py-2 rounded-lg bg-[#F9B706] text-[#0A2643] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#D89B05]">
              <span>Inquire About This Machine (RFQ)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  // MK SKAB: 12 Industrial Divisions
  if (mockupType === 'mkskab-services') {
    return (
      <DesktopBrowserFrame url="www.mkskab.com/services" windowTitle="12 Industrial Divisions & Engineering Services">
        <div className="space-y-3">
          <div className="text-sm font-bold text-white pb-2 border-b border-zinc-800">
            Industrial Capabilities & Engineering Divisions
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Heavy Equipment</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Rental Fleet & Logistics</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Hydraulic Maintenance</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Valves & Cylinders</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Heat Exchangers</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Boiler Turnaround</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Civil Contracting</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Turn-key Infrastructure</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Industrial Trading</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Hardware & Steel</div>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
              <div className="font-bold text-[#F9B706] text-[11px]">Crusher Materials</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">Aggregate Supply</div>
            </div>
          </div>
        </div>
      </DesktopBrowserFrame>
    );
  }

  return null;
}
