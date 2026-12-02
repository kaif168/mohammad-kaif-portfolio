import React from 'react';
import { GitPullRequest, Globe } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-28 border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.8rem, 11vw, 145px)' }}
          >
            Experience
          </h2>
          <p className="text-center text-[#D7E2EA]/70 text-sm sm:text-base font-light max-w-2xl mx-auto mb-14 sm:mb-20">
            Open-source contributions, issue resolution, code reviews, and
            collaborative software engineering across community repositories.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {EXPERIENCE.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 0.12} y={28}>
              <article className="group relative h-full rounded-[32px] border border-[#D7E2EA]/20 bg-[#121216] p-7 sm:p-9 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D7E2EA]/45 hover:shadow-[0_24px_60px_rgba(182,0,168,0.16)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br from-[#B600A8]/25 via-[#7621B0]/15 to-transparent blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs uppercase tracking-widest border border-[#B600A8]/50 bg-[#B600A8]/10 text-[#D7E2EA]">
                      <GitPullRequest size={13} className="text-[#B600A8]" />
                      {item.role}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#BBCCD7]">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                    {item.program}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    <Globe size={12} />
                    {item.mode}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#D7E2EA]/80 font-light leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B600A8] shrink-0 mt-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-[#D7E2EA]/10 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#0C0C0C] text-[#BBCCD7] border border-[#D7E2EA]/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
