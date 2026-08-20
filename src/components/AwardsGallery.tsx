import React from 'react';
import { AWARDS_LIST, WORKSHOPS_AND_CERTIFICATIONS } from '../data/portfolioData';
import { Trophy, Award, CheckCircle2, BookOpen, Star, Sparkles, ExternalLink } from 'lucide-react';

export const AwardsGallery: React.FC = () => {
  return (
    <section id="awards" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-amber-300 text-xs font-mono-code mb-3">
              <Trophy className="w-3.5 h-3.5" />
              <span>Competitive Honors & Accolades</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-100 tracking-tight">
              Awards, Honors & Certifications
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Consistent top-tier placement in collegiate business summits, advertising competitions, and executive internship programs.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-code text-amber-300 bg-amber-950/30 px-4 py-2 rounded-xl border border-amber-800/40">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>6 Major Honors & 5 Certifications</span>
          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {AWARDS_LIST.map((award) => (
            <div
              key={award.id}
              id={`award-card-${award.id}`}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-850 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-950/20 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-950/60 text-amber-300 border border-amber-800/40">
                    {award.rank}
                  </span>
                  <span className="text-xs text-zinc-500 font-mono-code">{award.year}</span>
                </div>

                <h3 className="text-lg font-display font-bold text-zinc-100 group-hover:text-amber-200 transition-colors mb-1">
                  {award.title}
                </h3>
                
                <div className="text-xs font-semibold text-zinc-400 mb-4 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>{award.event}</span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {award.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-500 font-mono-code">
                <span>Verified Recognition</span>
                <span className="text-amber-400/80">★ Top Placement</span>
              </div>
            </div>
          ))}
        </div>

        {/* Workshops & Professional Training */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/30 border border-zinc-850">
          <div className="flex items-center gap-2 text-zinc-100 font-display font-bold text-xl mb-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Workshops & Specialized Training</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mb-6">
            Continuous professional upskilling across capital markets, AI workflows, and executive leadership.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {WORKSHOPS_AND_CERTIFICATIONS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-850 hover:border-zinc-700 transition-colors flex items-start gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-zinc-200">{item.title}</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">{item.issuer}</div>
                  <div className="text-[10px] text-zinc-500 font-mono-code mt-1">{item.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
