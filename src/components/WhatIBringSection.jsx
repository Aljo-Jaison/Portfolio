import React from 'react';
import SpotlightShineCard from './SpotlightShineCard';

const capabilities = [
  {
    icon: '/assets/whatibring/discovery.webp',
    title: 'Understanding users before designing',
    description:
      "My experience conducting usability sessions on Tutoz and restructuring CEK's information architecture taught me to anchor decisions in real user needs rather than assumptions.",
  },
  {
    icon: '/assets/lookingfor/bulb.webp',
    title: 'End-to-end product thinking',
    description:
      'Owning 0-to-1 flows at Columsprout AI shaped how I take ambiguous ideas from early discovery and user flows through to interactive prototypes and refined interfaces.',
  },
  {
    icon: '/assets/cards/notepad.webp',
    title: 'Designing for scale, not just individual screens',
    description:
      'My experience establishing the foundational design system at Columsprout AI has shaped how I approach reusable components, consistency and evolving product requirements.',
  },
  {
    icon: '/assets/whatibring/collaboration.webp',
    title: 'Bridging design and engineering',
    description:
      'My Computer Science Engineering background helps me consider implementation constraints, communicate design intent and collaborate effectively with developers.',
  },
];

export default function WhatIBringSection() {
  return (
    <section
      aria-labelledby="what-i-bring-heading"
      className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100"
    >
      <div className="site-container">
        
        {/* Header with Editorial Illustration */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 sm:mb-10 md:mb-14">
          <div className="space-y-3 flex-1 max-w-3xl">
            <h2
              id="what-i-bring-heading"
              className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight"
            >
              What I bring to a product team
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              Practical product thinking, scalable UI systems, and close engineering collaboration grounded in real shipped work.
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center shrink-0 w-32 sm:w-36 md:w-40 h-24 select-none">
            <img
              src="/assets/lookingfor/hat-glasses.webp"
              alt="Product design toolkit illustration"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* 2x2 Grid of Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((card, index) => (
            <SpotlightShineCard
              key={index}
              className="w-full bg-white rounded-2xl p-6 sm:p-8 md:p-9 border border-zinc-200/80 shadow-xs hover:border-zinc-300 hover:shadow-md transition-all duration-200"
            >
              <div className="w-full space-y-5 flex-1 flex flex-col justify-start">
                {/* Clearly Visible Line-Art Illustration */}
                <div className="h-14 sm:h-16 flex items-center justify-start">
                  <img
                    src={card.icon}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-auto max-w-[140px] object-contain mix-blend-multiply"
                  />
                </div>

                {/* Title & Full-Width Responsive Description */}
                <div className="w-full space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="w-full text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </SpotlightShineCard>
          ))}
        </div>

      </div>
    </section>
  );
}
