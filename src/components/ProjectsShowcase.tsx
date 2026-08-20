import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ArrowUpRight, Filter, Search, Sparkles, TrendingUp, Award, Layers, Palette, Eye } from 'lucide-react';

interface ProjectsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Design & Branding', 'Digital Marketing & SEO', 'Content Strategy', 'HR & Talent Ops'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.keyTools.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono-code mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works & Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-100 tracking-tight">
              Featured Case Studies & Creative Projects
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Deep dives into digital marketing campaigns, brand identity systems, recruitment funnel optimizations, and analytical models.
            </p>
          </div>

          {/* Quick Metrics Total */}
          <div className="flex items-center gap-2 self-start md:self-auto text-xs font-mono-code text-zinc-400 bg-zinc-900/80 px-4 py-2 rounded-xl border border-zinc-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>{PROJECTS_DATA.length} Documented Case Studies</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-zinc-900/40 p-2 rounded-2xl border border-zinc-850">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`filter-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-zinc-800 text-emerald-400 border border-zinc-700 shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              id="search-projects-input"
              type="text"
              placeholder="Search tools, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/60 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => onSelectProject(project)}
              className="group relative rounded-2xl bg-zinc-900/50 border border-zinc-850 hover:border-zinc-700/80 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:shadow-black/40 hover:-translate-y-1"
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-zinc-800/80 text-emerald-400 border border-zinc-700/60">
                    {project.category}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono-code">
                    <span>{project.timeline}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors leading-snug mb-2 flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0 ml-2" />
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed mb-6">
                  {project.subtitle}
                </p>

                {/* Impact Metrics Banner inside Card */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {project.impactMetrics.slice(0, 2).map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-850">
                      <div className="text-lg font-display font-bold text-emerald-400">{m.value}</div>
                      <div className="text-[11px] text-zinc-400">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tool tags & CTA */}
              <div className="pt-4 border-t border-zinc-850/80 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.keyTools.slice(0, 3).map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400"
                    >
                      {tool}
                    </span>
                  ))}
                  {project.keyTools.length > 3 && (
                    <span className="px-2 py-0.5 text-[11px] text-zinc-500">
                      +{project.keyTools.length - 3} more
                    </span>
                  )}
                </div>

                <span className="text-xs font-semibold text-zinc-300 group-hover:text-emerald-300 inline-flex items-center gap-1 transition-colors">
                  Explore Case Study &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="p-12 text-center bg-zinc-900/30 rounded-2xl border border-zinc-800">
            <p className="text-zinc-400 text-sm">No projects matching your search criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-emerald-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
