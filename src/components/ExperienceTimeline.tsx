import React, { useState } from 'react';
import { EXPERIENCES, EDUCATION_LIST } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin, Award, CheckCircle2, Building, ChevronRight } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono-code mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Career Journey & Credentials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-100 tracking-tight">
              Experience & Academic Track
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Proven track record across human resources, digital outreach, tax compliance, and departmental leadership.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start md:self-auto text-xs">
            <button
              id="exp-tab-work"
              onClick={() => setActiveTab('work')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'work'
                  ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work & Leadership ({EXPERIENCES.length})</span>
            </button>
            <button
              id="exp-tab-education"
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'education'
                  ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education ({EDUCATION_LIST.length})</span>
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        {activeTab === 'work' ? (
          <div className="space-y-6">
            {EXPERIENCES.map((exp, index) => (
              <div
                key={exp.id}
                id={`exp-card-${exp.id}`}
                className="group relative rounded-2xl bg-zinc-900/40 border border-zinc-850 p-6 sm:p-8 hover:border-zinc-700/80 transition-all duration-300 hover:bg-zinc-900/60"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-zinc-850">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xl sm:text-2xl font-display font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                        {exp.role}
                      </span>
                      {exp.highlightBadge && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-800/40">
                          <Award className="w-3 h-3" />
                          {exp.highlightBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                      <Building className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{exp.company}</span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-xs text-zinc-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono-code text-zinc-400 bg-zinc-950/80 px-3 py-1.5 rounded-lg border border-zinc-800 self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-zinc-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Accomplishments Bullet Points */}
                <div className="space-y-2.5 mb-6">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-zinc-300 leading-normal">{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Skills tags */}
                <div className="pt-4 border-t border-zinc-850/80 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-zinc-500 font-mono-code mr-2">Key Competencies:</span>
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-zinc-950/60 border border-zinc-800 text-[11px] font-medium text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_LIST.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-zinc-900/40 border border-zinc-850 p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-700/80 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono-code font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                      Score: {edu.score}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono-code">{edu.period}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-zinc-100 mb-1">
                    {edu.degree}
                  </h3>
                  <div className="text-sm text-zinc-400 mb-6 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-zinc-500" />
                    <span>{edu.institution}</span>
                  </div>

                  <div className="space-y-2">
                    {edu.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-850 text-xs text-zinc-500 font-mono-code">
                  Verified Academic Credential
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
