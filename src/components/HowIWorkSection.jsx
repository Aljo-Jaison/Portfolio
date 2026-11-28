import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const workQuestions = [
  {
    id: 'ai-process',
    question: 'Do you use AI in your design process?',
    paragraphs: [
      'Absolutely. I see AI as more than just a productivity tool; I use it as a thinking partner and a second perspective throughout my design process. It helps me explore ideas, support research synthesis, challenge assumptions, identify potential blind spots and evaluate alternative approaches.',
      "However, I don't treat AI-generated insights as a substitute for real user research or validation. The responsibility for interpreting information, making design decisions and ensuring the quality of the final experience remains with me.",
    ],
  },
  {
    id: 'design-success',
    question: 'What makes a design successful in your opinion?',
    paragraphs: [
      "A successful design isn't necessarily the most visually impressive one. It's the one that helps users achieve their goals with the least unnecessary friction while supporting the objectives of the business.",
      'I believe good design should feel intentional, intuitive and accessible. Visual aesthetics are important, but they should strengthen the experience rather than distract from it.',
    ],
  },
  {
    id: 'unclear-requirements',
    question: "How do you approach a problem when the requirements aren't clear?",
    paragraphs: [
      "I start by asking questions rather than jumping directly into designing screens. I try to understand who we're designing for, what problem we're solving, why it matters and what constraints we're working within.",
      'When information is limited, I identify assumptions, explore possible solutions and validate them as early as possible. I prefer making informed, iterative decisions over committing prematurely to a solution.',
    ],
  },
  {
    id: 'engineering-background',
    question: 'Does your engineering background influence your design approach?',
    paragraphs: [
      'Definitely. My background in Computer Science Engineering helps me look at design from both a user experience and an implementation perspective.',
      'Understanding how digital products are built allows me to communicate more effectively with developers, anticipate technical constraints and design solutions that are practical, scalable and feasible without unnecessarily compromising the user experience.',
    ],
  },
  {
    id: 'feedback-disagreements',
    question: 'How do you handle feedback or disagreements about your designs?',
    paragraphs: [
      'I try not to become emotionally attached to a particular solution. Feedback is an opportunity to uncover perspectives that I may have overlooked.',
      "When I disagree with feedback, I explain the reasoning behind my decisions and try to understand the underlying concern. If evidence suggests that another approach is better, I'm comfortable revisiting my work.",
    ],
  },
  {
    id: 'confidentiality-nda',
    question: 'Why are some of your project screens or details not publicly available?',
    paragraphs: [
      "Some of the products I've worked on involve confidential business information, proprietary workflows and design assets protected by non-disclosure agreements.",
      'Where necessary, I use representative mockups and simplified explanations to communicate my contributions and design reasoning without exposing sensitive information. I believe respecting confidentiality is an important part of being a responsible designer.',
    ],
  },
  {
    id: 'continuous-improvement',
    question: 'What are you currently working on improving as a designer?',
    paragraphs: [
      "I'm continuously working on strengthening my product thinking, research capabilities and ability to measure the effectiveness of design decisions beyond visual quality.",
      "I'm particularly interested in understanding how people interact with AI-powered products, how to build trust through thoughtful interactions and how to design scalable systems that evolve alongside growing products.",
    ],
  },
];

export default function HowIWorkSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="how-i-work"
      aria-labelledby="how-i-work-heading"
      className="py-14 sm:py-20 md:py-24 lg:py-28 bg-white border-t border-zinc-100"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column (~35%): Section Introduction */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="space-y-4">
              <h2
                id="how-i-work-heading"
                className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-zinc-950 tracking-tight leading-[1.12]"
              >
                A little more about how I work.
              </h2>

              <p className="text-sm sm:text-[15px] text-zinc-600 leading-[1.65]">
                Beyond the interfaces, here's a closer look at how I approach problems, make decisions and collaborate to build meaningful products.
              </p>
            </div>

            {/* Larger Editorial Line-Art Illustration below heading */}
            <div className="pt-2 w-44 h-44 sm:w-52 sm:h-52 lg:w-56 lg:h-56 select-none">
              <img
                src="/assets/sections/how-i-work.webp"
                alt="Design thinking and collaboration illustration"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right Column (~65%): Minimal Accessible Accordion */}
          <div className="lg:col-span-8">
            <div className="border-t border-b border-zinc-200/90 divide-y divide-zinc-200/90">
              {workQuestions.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `how-i-work-btn-${item.id}`;
                const panelId = `how-i-work-panel-${item.id}`;

                return (
                  <div key={item.id} className="group">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-4 transition-colors"
                    >
                      <span
                        className={`text-base sm:text-lg font-medium tracking-tight transition-colors duration-200 ${
                          isOpen
                            ? 'text-zinc-950'
                            : 'text-zinc-800 group-hover:text-zinc-950'
                        }`}
                      >
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-zinc-500 group-hover:text-zinc-950 group-hover:bg-zinc-100 transition-colors duration-200"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[1.75]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[1.75]" />
                        )}
                      </span>
                    </button>

                    {/* Smooth 220ms ease-out accordion panel */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-6 pr-4 sm:pr-10 space-y-3 text-sm sm:text-base text-zinc-600 leading-[1.65] font-normal">
                          {item.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
