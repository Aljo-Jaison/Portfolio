import React from 'react';
import { Sparkles } from 'lucide-react';

const processSteps = [
  {
    step: 'Principle 1/6',
    title: 'Understand before solving',
    description: 'Clarify the business goals, user needs, technical constraints, and KPIs before jumping into solutions.',
    bg: 'bg-[#FDF2F7]',
  },
  {
    step: 'Principle 2/6',
    title: 'Identify the most important user journey',
    description: 'Map the core user flow, prioritize primary actions, and account for critical edge cases.',
    bg: 'bg-[#FAF1E8]',
  },
  {
    step: 'Principle 3/6',
    title: 'Explore alternatives before committing',
    description: 'Lay out and compare structural directions early without getting lost in premature visual polish.',
    bg: 'bg-[#EBF4ED]',
  },
  {
    step: 'Principle 4/6',
    title: 'Establish clarity and consistency',
    description: 'Apply design systems, accessible color contrast, typography, spacing, and clear visual hierarchy.',
    bg: 'bg-[#F5EBE6]',
  },
  {
    step: 'Principle 5/6',
    title: 'Validate assumptions with appropriate evidence',
    description: 'Create interactive prototypes and test with real users or stakeholders to catch friction early.',
    bg: 'bg-[#EEF0FA]',
  },
  {
    step: 'Principle 6/6',
    title: 'Stay involved through implementation',
    description: 'Deliver developer-ready specs, support engineering handoff, and iterate based on real usage.',
    bg: 'bg-[#FDF0F4]',
  },
];

export default function DesignProcess() {
  return (
    <section id="process" className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100">
      <div className="site-container">
        
        {/* Header with Medal Ribbon Illustration */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 sm:mb-10 md:mb-14">
          <div className="space-y-3 flex-1 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              Design Principles
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              A user-centered, evidence-informed approach built to solve real problems, not just deliver pretty screens.
            </p>
          </div>

          {/* Medal Illustration */}
          <div className="hidden md:flex items-center justify-center shrink-0 w-24 sm:w-28 h-20 sm:h-24">
            <img 
              src="/assets/sections/medal-icon.svg" 
              alt="Design Process Medal" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* 6 Process Cards Stacked Vertically matching screenshot */}
        <div className="space-y-4">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className={`${step.bg} rounded-2xl p-6 sm:p-7 border border-zinc-200/40 hover:border-zinc-300/80 transition-all duration-200 space-y-3`}
            >
              {/* Badge Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-zinc-200/60 shadow-2xs">
                <Sparkles className="w-3 h-3 text-zinc-400" />
                <span className="text-xs font-bold text-zinc-700">
                  {step.step}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
