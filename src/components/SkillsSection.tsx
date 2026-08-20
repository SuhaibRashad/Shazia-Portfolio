import React, { useState } from 'react';
import { SKILL_CATEGORIES, PERSONAL_INFO } from '../data/portfolioData';
import { Layers, Sparkles, CheckCircle, Globe, Camera, Video, Scissors, Compass, Award } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Digital & Analytics', 'Management & Strategy', 'Creative & Visual Arts', 'Personal Competencies'];

  const displayedCategories = SKILL_CATEGORIES.filter((cat) =>
    activeCategory === 'All' ? true : cat.title === activeCategory
  );

  return (
    <section id="skills" className="py-20 md:py-28 bg-zinc-950/40 border-t border-zinc-850 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono-code mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Skill Matrix & Specializations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-100 tracking-tight">
              Skills, Capabilities & Creative Toolkit
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              A balanced blend of analytical rigor, quantitative modeling, strategic content execution, and interpersonal leadership.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start md:self-auto text-xs pb-1 sm:pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {displayedCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-zinc-900/50 border border-zinc-850 hover:border-zinc-700/80 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-lg sm:text-xl font-display font-bold text-zinc-100">
                    {cat.title}
                  </h3>
                  <span className="text-[11px] font-mono-code text-zinc-500 uppercase">
                    {cat.skills.length} Domains
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mb-6">{cat.description}</p>

                <div className="space-y-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-zinc-700 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-sm font-semibold text-zinc-200">{skill.name}</span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="text-[11px] font-mono text-emerald-400/90 font-medium ml-1">
                          [{skill.level}]
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Multilingual Fluency & Interests / Hobbies */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Languages */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 space-y-4">
            <div className="flex items-center gap-2 text-zinc-100 font-display font-bold text-lg">
              <Globe className="w-5 h-5 text-sky-400" />
              <span>Languages Known</span>
            </div>
            <p className="text-xs text-zinc-400">
              Multilingual fluency facilitating seamless stakeholder and multi-regional team communications.
            </p>

            <div className="space-y-2.5">
              {PERSONAL_INFO.languages.map((lang, lIdx) => (
                <div
                  key={lIdx}
                  className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/60 border border-zinc-850 text-xs"
                >
                  <span className="font-semibold text-zinc-200">{lang.name}</span>
                  <span className="text-zinc-400 font-mono-code">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Creative Hobbies */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 space-y-4">
            <div className="flex items-center gap-2 text-zinc-100 font-display font-bold text-lg">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Interests & Creative Disciplines</span>
            </div>
            <p className="text-xs text-zinc-400">
              Creative pursuits that nurture spatial aesthetics, storytelling precision, and tactile craftsmanship.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PERSONAL_INFO.interests.map((item, iIdx) => (
                <div
                  key={iIdx}
                  className="p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-850 hover:border-zinc-700 transition-colors flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-400 shrink-0">
                    {item.icon === 'Camera' && <Camera className="w-4 h-4" />}
                    {item.icon === 'Sparkles' && <Sparkles className="w-4 h-4" />}
                    {item.icon === 'Video' && <Video className="w-4 h-4" />}
                    {item.icon === 'Scissors' && <Scissors className="w-4 h-4" />}
                    {item.icon === 'Compass' && <Compass className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zinc-200">{item.title}</div>
                    <p className="text-[12px] text-zinc-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
