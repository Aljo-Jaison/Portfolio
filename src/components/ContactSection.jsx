import React from 'react';
import { Mail, FileText, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ContactSection() {
  const emailHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    'Product Design Opportunity / Collaboration – [Your Name / Company]'
  )}&body=${encodeURIComponent(
    'Hi Aljo,\n\nI came across your portfolio and would love to connect.\n\n• Company / Project: \n• Role / Opportunity: \n• Details: \n\nBest regards,'
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-12 sm:py-16 md:py-24 lg:py-28 bg-white border-t border-zinc-100"
    >
      <div className="site-container">

        {/* Section Header with Line Art Envelope Illustration */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 sm:mb-10 md:mb-14">
          <div className="space-y-3 flex-1 max-w-3xl">
            <h1
              id="contact-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight"
            >
              Let's build thoughtful products together.
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed tracking-normal">
              I'm currently exploring Product Designer and UI/UX Designer opportunities where I can contribute to meaningful products and grow alongside experienced teams.
            </p>
          </div>

          {/* Contact Line Art Illustration */}
          <div className="hidden md:flex items-center justify-center shrink-0 w-28 sm:w-32 md:w-36 h-24 select-none">
            <img
              src="/assets/sections/contact-envelope.webp"
              alt="Get In Touch"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Focused Dark Opportunity & Contact Card */}
        <div className="w-full max-w-[680px] rounded-3xl border border-zinc-800 bg-zinc-950 text-white p-6 sm:p-8 md:p-9 shadow-sm space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
              <span>Open to new opportunities</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Let's build thoughtful products together.
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              I'm currently exploring Product Designer and UI/UX Designer opportunities where I can contribute to meaningful products and grow alongside experienced teams.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href={emailHref}
              className="flex-1 py-3.5 px-6 min-h-[48px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <a
              href="/Aljo_KJ_Product_Designer_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-6 min-h-[48px] rounded-full border border-zinc-700 bg-transparent hover:bg-white hover:text-zinc-950 hover:border-white text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <FileText className="w-4 h-4 text-zinc-300 group-hover:text-zinc-950 transition-colors" aria-hidden="true" />
              <span>View résumé</span>
            </a>
          </div>
        </div>

        {/* Other Profiles & Social Presence Strip */}
        <div className="mt-14 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left">
            <span className="text-sm sm:text-base font-bold text-zinc-950 tracking-tight block">
              Connect across platforms
            </span>
            <span className="text-xs sm:text-sm text-zinc-600 font-medium">
              LinkedIn, Behance, GitHub, and Pinterest
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {/* LinkedIn */}
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-xs sm:text-sm font-semibold text-zinc-800 transition-all shadow-2xs group"
            >
              <svg className="w-4 h-4 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span>LinkedIn</span>
              <span className="text-zinc-500 group-hover:text-zinc-800 transition-colors" aria-hidden="true">↗</span>
            </a>

            {/* Behance */}
            <a
              href={personalInfo.socials.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-xs sm:text-sm font-semibold text-zinc-800 transition-all shadow-2xs group"
            >
              <svg className="w-4 h-4 fill-[#0057FF]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.171 3-3.455 0-5.555-2.261-5.555-5.589 0-3.414 2.212-5.411 5.309-5.411 3.42 0 4.966 2.193 4.887 5.765h-7.464c.05 1.748 1.328 2.835 3.014 2.835 1.583 0 2.457-.655 2.842-1.6h2.138zm-5.061-4.996c-1.398 0-2.316.899-2.428 2.378h4.639c-.066-1.503-.96-2.378-2.211-2.378zm-11.415-7.004h5.275c2.379 0 4.093 1.077 4.093 3.327 0 1.32-.716 2.34-1.854 2.85 1.529.539 2.38 1.761 2.38 3.403 0 2.502-1.996 3.72-4.594 3.72h-5.3v-13.3zm2.845 2.355v2.969h2.192c1.075 0 1.73-.559 1.73-1.488 0-.91-.655-1.481-1.73-1.481h-2.192zm0 5.258v3.385h2.368c1.194 0 1.954-.601 1.954-1.691 0-1.072-.76-1.694-1.954-1.694h-2.368z"/>
              </svg>
              <span>Behance</span>
              <span className="text-zinc-500 group-hover:text-zinc-800 transition-colors" aria-hidden="true">↗</span>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-xs sm:text-sm font-semibold text-zinc-800 transition-all shadow-2xs group"
            >
              <svg className="w-4 h-4 fill-zinc-950" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span>GitHub</span>
              <span className="text-zinc-500 group-hover:text-zinc-800 transition-colors" aria-hidden="true">↗</span>
            </a>

            {/* Pinterest */}
            <a
              href={personalInfo.socials.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-xs sm:text-sm font-semibold text-zinc-800 transition-all shadow-2xs group"
            >
              <svg className="w-4 h-4 fill-[#E60023]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
              </svg>
              <span>Pinterest</span>
              <span className="text-zinc-500 group-hover:text-zinc-800 transition-colors" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
