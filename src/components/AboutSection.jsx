import React from 'react';
import { Check, Download, Compass, Layers, Code2 } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const designIdentity = [
  {
    icon: Compass,
    title: 'Curiosity',
    description: 'Understanding why before deciding how.',
  },
  {
    icon: Layers,
    title: 'Systems thinking',
    description: 'Designing experiences that remain coherent as products evolve.',
  },
  {
    icon: Code2,
    title: 'Technical awareness',
    description: 'Connecting thoughtful design with practical implementation.',
  },
];

const careerMilestones = [
  {
    year: "Jan '26 – Oct '26",
    role: 'Product Designer - AI & SaaS',
    company: 'columsproutAI',
    description: 'Owning end-to-end product design for AI-powered SaaS workflows, building a scalable design system with reusable components and tokens, and delivering developer-ready Figma specifications.',
  },
  {
    year: "May '25 – Aug '25",
    role: 'UX/UI Design Intern',
    company: 'SATCARD - IIT PALAKKAD',
    description: 'Designed mobile and web experiences (TUTOZ learning platform), conducted usability testing with 15+ users, and collaborated closely with engineering teams for production-ready handoff.',
  },
];

export default function AboutSection() {
  const { navigate } = useNavigation();

  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100">
      <div className="site-container">
        
        {/* Section Heading & Subtitle */}
        <div className="mb-6 sm:mb-8">
          <div className="space-y-3 max-w-3xl">
            <h1 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight">
              A little about me.
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed tracking-normal">
              Designing at the intersection of human behavior, technology and clear digital experiences.
            </p>
          </div>
        </div>

        {/* 1. CTAs + Editorial Biography (Left, flex-1) & Full Uncropped Studio Portrait (Right, tight gap) */}
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center lg:items-start mb-6 sm:mb-8">
          <div className="flex-1 w-full flex flex-col gap-6">
            {/* CTA Row (Top aligns with top of Portrait on desktop) */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="/contact"
                onClick={(e) => { e.preventDefault(); navigate('contact'); }}
                className="btn-secondary min-h-[44px] inline-flex items-center px-4 sm:px-5 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer"
              >
                Let's Connect
              </a>
              <a
                href="/Aljo_KJ_Product_Designer_Resume.pdf"
                download="Aljo_KJ_Product_Designer_Resume.pdf"
                className="btn-primary min-h-[44px] inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm transition-all shadow-xs"
                title="Download Resume (PDF)"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aljo-kj/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-zinc-800 hover:text-zinc-950 hover:bg-zinc-50 border border-zinc-200/80 transition-all shadow-xs"
              >
                <span>LinkedIn</span>
                <span className="text-zinc-500" aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Biography Card (Bottom aligns with bottom of Portrait on desktop) */}
            <div className="flex-1 bg-white rounded-2xl p-6 sm:p-8 md:p-10 border border-zinc-200/70 shadow-xs flex flex-col justify-center">
              <div className="w-full space-y-4 text-sm sm:text-base text-zinc-700 leading-[1.7] tracking-normal">
                <p>
                  I'm a <strong className="font-semibold text-zinc-950">Product Designer</strong> with a background in <strong className="font-semibold text-zinc-950">Computer Science Engineering</strong> and an interest in how <strong className="font-semibold text-zinc-950">design, technology and human behavior</strong> intersect.
                </p>
                <p>
                  My experience spans <strong className="font-semibold text-zinc-950">AI-powered products</strong>, <strong className="font-semibold text-zinc-950">SaaS platforms</strong>, <strong className="font-semibold text-zinc-950">mobile applications</strong> and <strong className="font-semibold text-zinc-950">responsive web experiences</strong>. I enjoy understanding complex problems, <strong className="font-semibold text-zinc-950">making sense of ambiguity</strong> and turning ideas into experiences that feel clear and purposeful.
                </p>
                <p>
                  My engineering background helps me approach design <strong className="font-semibold text-zinc-950">beyond the interface</strong> — considering how products are built, <strong className="font-semibold text-zinc-950">how systems scale</strong> and how design decisions translate into real experiences.
                </p>
                <p>
                  I'm continuously learning, experimenting and refining my approach, with the belief that thoughtful design begins with <strong className="font-semibold text-zinc-950">curiosity</strong> and improves through <strong className="font-semibold text-zinc-950">collaboration</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Full Uncropped Designer Portrait (75% scale, 3:4 natural ratio, Grayscale -> Color on hover) */}
          <div className="shrink-0 w-full lg:w-auto flex justify-center lg:justify-end">
            <div className="w-[75%] max-w-[260px] sm:max-w-[280px] lg:w-[290px] aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shadow-sm select-none group">
              <img 
                src="/assets/sections/aljo-portrait.webp" 
                alt="Aljo K J — Product Designer" 
                className="w-full h-full object-contain filter grayscale-0 lg:grayscale transition-all duration-500 ease-out lg:group-hover:grayscale-0 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* 2. Three Design Identity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {designIdentity.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-zinc-200/70 shadow-xs hover:border-zinc-300 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-center shadow-2xs">
                    <Icon className="w-5 h-5 text-zinc-900 stroke-[1.8]" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm text-zinc-600 leading-relaxed tracking-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Career Track Record & Milestones */}
        <div className="bg-white rounded-2xl p-5 sm:p-7 md:p-9 border border-zinc-200/70 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-zinc-950 tracking-tight">
                Career Track Record
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
                Key roles & track record
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200/80 text-zinc-700">
              2025 – 2026
            </span>
          </div>

          <div className="space-y-6 pt-1">
            {careerMilestones.map((milestone, idx) => (
              <div 
                key={idx} 
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-zinc-100 last:border-b-0 last:pb-0"
              >
                <div className="space-y-1.5 flex-1 pr-0 sm:pr-8">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" aria-hidden="true"></span>
                    <h3 className="text-sm sm:text-base font-bold text-zinc-950 tracking-tight">
                      {milestone.role}
                    </h3>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-emerald-800 pl-4">
                    {milestone.company}
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed tracking-normal pl-4 pt-1">
                    {milestone.description}
                  </p>
                </div>
                <div className="text-xs font-mono text-zinc-700 pl-4 sm:pl-0 sm:shrink-0 pt-0.5 sm:text-right">
                  <span className="inline-block px-3 py-1.5 rounded-md bg-zinc-50 border border-zinc-200/80 text-xs font-semibold text-zinc-800">
                    {milestone.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-zinc-700">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-700 stroke-[3]" aria-hidden="true" />
              Case Studies & References available upon request
            </span>
            <a
              href={`mailto:aljojaisonk1@gmail.com?subject=${encodeURIComponent("Inquiry: Case Studies & References Request – [Your Name / Company]")}&body=${encodeURIComponent("Hi Aljo,\n\nI came across your portfolio and would love to review your full case studies and references.\n\nCould you please share:\n1. Detailed / NDA-protected case studies\n2. Professional client & colleague references\n\nA bit about our team / project:\n• Company / Organization: [Your Company / Organization]\n• Opportunity Type: [Full-time / Contract / Freelance Project]\n• Role / Scope: [Brief description of what you are looking for]\n\nLooking forward to hearing from you!\n\nBest regards,\n[Your Name]\n[Your Title / LinkedIn Profile]")}`}
              className="font-bold text-zinc-950 hover:underline"
            >
              Inquire for details →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
