import React from 'react';
import { Layers, Compass, Code2, TrendingUp } from 'lucide-react';
import SpotlightShineCard from './SpotlightShineCard';
import { useNavigation } from '../context/NavigationContext';

const specializations = [
  {
    name: 'Figma & FigJam',
    roleTag: 'Design Ops',
    description: 'Auto-layout wizardry, advanced component variants, design tokens, and interactive variables for rock-solid design ops.',
    iconType: 'image',
    iconSrc: '/assets/tools/figma.svg',
  },
  {
    name: 'Product Strategy & UX',
    roleTag: 'UX Strategist',
    description: 'User research, journey mapping, heuristic evaluations, and data-informed product discovery to solve real problems.',
    iconType: 'lucide',
    LucideIcon: Compass,
  },
  {
    name: 'Design Systems & Tokens',
    roleTag: 'System Architect',
    description: 'Scalable enterprise component libraries, multi-brand themes, and WCAG accessibility standards built for speed.',
    iconType: 'lucide',
    LucideIcon: Layers,
  },
  {
    name: 'Prototyping & Motion',
    roleTag: 'Motion & Micro-UX',
    description: 'Interactive flows, micro-interactions, and clickable high-fidelity prototypes that communicate intent, reduce friction, and delight users.',
    iconType: 'image',
    iconSrc: '/assets/tools/lottie.svg',
  },
  {
    name: 'Developer Handoff & Implementation',
    roleTag: 'Design to Code',
    description: 'End-to-end design support, organized Figma files, and clear component specifications to ensure smooth, pixel-perfect engineering handoff.',
    iconType: 'lucide',
    LucideIcon: Code2,
  },
  {
    name: 'Conversion Optimization',
    roleTag: 'Proven Growth',
    description: 'A/B testing flows, funnel drop-off diagnosis, checkout streamline, and UX copy alignment that measurably move metrics.',
    iconType: 'lucide',
    LucideIcon: TrendingUp,
  },
];

// Technical Tools & Software Stack from Resume
const softwareTools = [
  { name: 'Figma', category: 'UI & Systems', logo: '/assets/tools/stack/figma.svg' },
  { name: 'Illustrator', category: 'Vector & Brand', logo: '/assets/tools/stack/illustrator.svg' },
  { name: 'Photoshop', category: 'Visual & Assets', logo: '/assets/tools/stack/photoshop.svg' },
  { name: 'After Effects', category: 'Motion Graphics', logo: '/assets/tools/stack/aftereffects.svg' },
  { name: 'Premiere Pro', category: 'Video Editing', logo: '/assets/tools/stack/premierepro.svg' },
  { name: 'Unreal Engine', category: '3D & Interactive', logo: '/assets/tools/stack/unrealengine.svg' },
  { name: 'Blender', category: '3D Modeling', logo: '/assets/tools/stack/blender.svg' },
  { name: 'Canva', category: 'Quick Collateral', logo: '/assets/tools/stack/canva.svg' },
  { name: 'HTML5', category: 'Semantic Web', logo: '/assets/tools/stack/html5.svg' },
  { name: 'CSS3', category: 'Styling & Layout', logo: '/assets/tools/stack/css3.svg' },
  { name: 'JavaScript', category: 'Interactivity', logo: '/assets/tools/stack/javascript.svg' },
  { name: 'React.js', category: 'UI Engineering', logo: '/assets/tools/stack/react.svg' },
  { name: 'Next.js', category: 'Web Framework', logo: '/assets/tools/stack/nextjs.svg' },
  { name: 'GitHub', category: 'Version Control', logo: '/assets/tools/stack/github.svg' },
  { name: 'Vercel', category: 'Deployment', logo: '/assets/tools/stack/vercel.svg' },
  { name: 'ChatGPT', category: 'AI & Synthesis', logo: '/assets/tools/stack/chatgpt.svg' },
  { name: 'Claude', category: 'AI & Prototyping', logo: '/assets/tools/stack/claude.svg' },
  { name: 'Antigravity', category: 'Agentic IDE', logo: '/assets/tools/stack/antigravity.svg' },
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
              Honed across 1+ years of product design experience—from strategic UX discovery to design system architecture and code-level developer handoff.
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
                {/* Card Top: Icon & Role Badge */}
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
                        <Icon className="w-5 h-5 text-zinc-900 stroke-[1.8]" />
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
                    <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed tracking-normal">
                      {spec.description}
                    </p>
                  </div>
                </div>
              </SpotlightShineCard>
            );
          })}
        </div>

        {/* Tools & Software Stack Strip */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-zinc-100 space-y-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 tracking-tight">
              Tools & Stack I Work With
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4">
            {softwareTools.map((tool) => (
              <SpotlightShineCard
                key={tool.name}
                spotlightColor="rgba(24, 24, 27, 0.08)"
                className="w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.7rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.85rem)] bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-2xs hover:border-zinc-300 hover:shadow-md transition-all duration-300 cursor-default"
              >
                <div className="flex flex-col items-center text-center space-y-3 py-1">
                  {/* Greyed-out by default, full OG brand color on hover */}
                  <div className="w-11 h-11 rounded-xl bg-zinc-50/90 border border-zinc-200/60 flex items-center justify-center p-2 transition-all duration-300 group-hover:bg-white group-hover:scale-105 group-hover:border-zinc-300/80 shadow-2xs">
                    <img
                      src={tool.logo}
                      alt={`${tool.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain filter grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-bold text-zinc-900 tracking-tight">
                      {tool.name}
                    </div>
                    <div className="text-[11px] font-medium text-zinc-400 group-hover:text-zinc-600 transition-colors">
                      {tool.category}
                    </div>
                  </div>
                </div>
              </SpotlightShineCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
