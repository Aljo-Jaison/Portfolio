import React from 'react';
import { Layers, Compass, Code2, TrendingUp } from 'lucide-react';
import SpotlightShineCard from './SpotlightShineCard';
import { useNavigation } from '../context/NavigationContext';

const specializations = [
  {
    name: 'Figma & FigJam',
    roleTag: 'Design Ops',
    description:
      'Component-based design workflows, structured variants, design tokens, and interactive variables for consistent and maintainable design systems.',
    iconType: 'image',
    iconSrc: '/assets/tools/figma.svg',
  },
  {
    name: 'Product Strategy & UX',
    roleTag: 'Product discovery & UX',
    description:
      'User research, journey mapping, heuristic evaluations, and structured product discovery to solve real user problems.',
    iconType: 'lucide',
    LucideIcon: Compass,
  },
  {
    name: 'Design Systems & Tokens',
    roleTag: 'Design systems',
    description:
      'Reusable component libraries, multi-brand themes, and WCAG accessibility standards built for clarity and consistency.',
    iconType: 'lucide',
    LucideIcon: Layers,
  },
  {
    name: 'Prototyping & Motion',
    roleTag: 'Interaction & Flows',
    description:
      'Interactive flows, subtle micro-interactions, and clickable prototypes that communicate intent and reduce user friction.',
    iconType: 'image',
    iconSrc: '/assets/tools/lottie.svg',
  },
  {
    name: 'Developer Handoff & Implementation',
    roleTag: 'Design to Code',
    description:
      'End-to-end design support, organized Figma files, and clear, implementation-ready specifications for smooth engineering collaboration.',
    iconType: 'lucide',
    LucideIcon: Code2,
  },
  {
    name: 'Conversion Optimization',
    roleTag: 'Conversion-focused UX',
    description:
      'Testing user flows, diagnosing funnel drop-offs, streamlining checkouts, and aligning UX copy with business goals.',
    iconType: 'lucide',
    LucideIcon: TrendingUp,
  },
];

// Categorized Tools & Stack
const toolCategories = [
  {
    category: 'Core product design',
    tools: [
      { name: 'Figma', logo: '/assets/tools/stack/figma.svg' },
      { name: 'FigJam', logo: '/assets/tools/stack/figjam.svg' },
      { name: 'Miro', logo: '/assets/tools/stack/miro.svg' },
      { name: 'Illustrator', logo: '/assets/tools/stack/illustrator.svg' },
      { name: 'Photoshop', logo: '/assets/tools/stack/photoshop.svg' },
    ],
  },
  {
    category: 'Design engineering',
    tools: [
      { name: 'HTML', logo: '/assets/tools/stack/html5.svg' },
      { name: 'CSS', logo: '/assets/tools/stack/css3.svg' },
      { name: 'JavaScript', logo: '/assets/tools/stack/javascript.svg' },
      { name: 'React', logo: '/assets/tools/stack/react.svg' },
      { name: 'Next.js', logo: '/assets/tools/stack/nextjs.svg' },
      { name: 'GitHub', logo: '/assets/tools/stack/github.svg' },
    ],
  },
  {
    category: 'AI-assisted workflows',
    tools: [
      { name: 'ChatGPT', logo: '/assets/tools/stack/chatgpt.svg' },
      { name: 'Claude', logo: '/assets/tools/stack/claude.svg' },
      { name: 'Antigravity', logo: '/assets/tools/stack/antigravity.svg' },
    ],
  },
  {
    category: 'Additional creative capabilities',
    tools: [
      { name: 'After Effects', logo: '/assets/tools/stack/aftereffects.svg' },
      { name: 'Premiere Pro', logo: '/assets/tools/stack/premierepro.svg' },
      { name: 'Blender', logo: '/assets/tools/stack/blender.svg' },
      { name: 'Unreal Engine', logo: '/assets/tools/stack/unrealengine.svg' },
      { name: 'Canva', logo: '/assets/tools/stack/canva.svg' },
    ],
  },
];

export default function SkillsAndTools() {
  const { navigate } = useNavigation();

  return (
    <section id="specialisations" className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100">
      <div className="site-container">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 sm:mb-10 md:mb-14">
          <div className="space-y-3 flex-1 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
              Design Specialisations
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed tracking-normal">
              Honed across 1+ years of product design experience—from product discovery to consistent design systems and implementation-ready handoff.
            </p>
            <div className="pt-2">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('contact');
                }}
                className="btn-secondary px-5 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer"
              >
                Let's Connect
              </a>
            </div>
          </div>

          {/* Header Illustration */}
          <div className="hidden md:flex items-center justify-center shrink-0 w-28 sm:w-32 md:w-36 h-24">
            <img 
              src="/assets/sections/specialisations-tools.webp" 
              alt="Design Specialisations" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* 2x3 White Rounded Cards Grid with Spotlight & Shine Effect */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specializations.map((spec, index) => {
            const Icon = spec.LucideIcon;
            return (
              <SpotlightShineCard
                key={index}
                className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border border-zinc-200/70 shadow-xs hover:border-zinc-300 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-zinc-50 border border-zinc-200/60 flex items-center justify-center p-2.5 group-hover:bg-zinc-100/80 transition-colors shadow-2xs">
                      {spec.iconType === 'image' ? (
                        <img 
                          src={spec.iconSrc} 
                          alt={spec.name} 
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <Icon className="w-5 h-5 text-zinc-900 stroke-[1.8]" aria-hidden="true" />
                      )}
                    </div>

                    <span className="text-xs font-bold tracking-wide uppercase px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200/80 text-zinc-700">
                      {spec.roleTag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                      {spec.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed tracking-normal">
                      {spec.description}
                    </p>
                  </div>
                </div>
              </SpotlightShineCard>
            );
          })}
        </div>

        {/* Categorized Tools & Software Stack */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-zinc-100 space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
              Tools & Stack I Work With
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600">
              Organized by my core product design workflow, engineering collaboration, AI tools, and creative production.
            </p>
          </div>

          <div className="space-y-8">
            {toolCategories.map((group) => (
              <div key={group.category} className="space-y-3.5">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-600">
                  {group.category}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
                  {group.tools.map((tool) => (
                    <SpotlightShineCard
                      key={tool.name}
                      spotlightColor="rgba(24, 24, 27, 0.08)"
                      className="bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs hover:border-zinc-300 hover:shadow-md transition-all duration-300 cursor-default"
                    >
                      <div className="flex flex-col items-center text-center space-y-2.5 py-1">
                        {/* Full color on mobile; greyed-out -> brand color on desktop hover */}
                        <div className="w-11 h-11 rounded-xl bg-zinc-50/90 border border-zinc-200/60 flex items-center justify-center p-2 transition-all duration-300 group-hover:bg-white group-hover:scale-105 group-hover:border-zinc-300/80 shadow-2xs">
                          <img
                            src={tool.logo}
                            alt={`${tool.name} logo`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain filter grayscale-0 lg:grayscale opacity-95 lg:opacity-65 transition-all duration-300 lg:group-hover:grayscale-0 lg:group-hover:opacity-100"
                          />
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-zinc-900 tracking-tight">
                          {tool.name}
                        </div>
                      </div>
                    </SpotlightShineCard>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
