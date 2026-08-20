import React, { useState } from 'react';
import { Project } from '../types';
import { X, CheckCircle2, ArrowRight, ExternalLink, Sparkles, TrendingUp, Layers, Award, BarChart3, Mail, FileSpreadsheet, ShieldCheck } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects
}) => {
  if (!project) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'strategy' | 'deliverables' | 'interactive'>('overview');

  const nextProject = allProjects[(allProjects.findIndex(p => p.id === project.id) + 1) % allProjects.length];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="case-study-modal-container"
        className="relative w-full max-w-4xl bg-[#111317] border border-zinc-850 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-7 border-b border-zinc-800 bg-zinc-900/70 flex items-start justify-between gap-4 sticky top-0 z-20 backdrop-blur-md">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-zinc-800 text-emerald-400 border border-zinc-700">
                {project.category}
              </span>
              <span className="text-xs text-zinc-400 font-mono-code">
                {project.timeline} • {project.clientOrOrg}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-zinc-100">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Role: <span className="text-zinc-200 font-medium">{project.role}</span>
            </p>
          </div>

          <button
            id="close-case-study-btn"
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 pb-2 border-b border-zinc-850 bg-zinc-950/40 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-zinc-800 text-emerald-400 border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Executive Summary & Impact
          </button>
          <button
            onClick={() => setActiveTab('strategy')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'strategy'
                ? 'bg-zinc-800 text-emerald-400 border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Problem & Strategic Solution
          </button>
          <button
            onClick={() => setActiveTab('deliverables')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'deliverables'
                ? 'bg-zinc-800 text-emerald-400 border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Deliverables & Tools
          </button>
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'interactive'
                ? 'bg-zinc-800 text-emerald-400 border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Interactive Artifact Preview
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Impact Metrics Grid */}
              <div>
                <h4 className="text-xs uppercase font-mono-code text-zinc-400 tracking-wider mb-3">
                  Verified Outcome & Key Metrics
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.impactMetrics.map((metric, i) => (
                    <div key={i} className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                      <div className="text-2xl font-display font-bold text-emerald-400 mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs font-semibold text-zinc-200">{metric.label}</div>
                      {metric.sublabel && (
                        <div className="text-[11px] text-zinc-500 mt-0.5">{metric.sublabel}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Description */}
              <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-850">
                <h4 className="text-xs uppercase font-mono-code text-zinc-400 tracking-wider mb-2">
                  Project Narrative
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Key Highlights */}
              <div>
                <h4 className="text-xs uppercase font-mono-code text-zinc-400 tracking-wider mb-3">
                  Core Implementation Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.featuresOrHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-zinc-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial if present */}
              {project.testimonialOrQuote && (
                <div className="p-5 rounded-xl bg-gradient-to-r from-emerald-950/30 to-zinc-900 border border-emerald-800/30">
                  <p className="italic text-sm text-zinc-200 mb-2">
                    "{project.testimonialOrQuote.quote}"
                  </p>
                  <div className="text-xs font-semibold text-emerald-400">
                    {project.testimonialOrQuote.author} — <span className="text-zinc-400 font-normal">{project.testimonialOrQuote.designation}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'strategy' && (
            <div className="space-y-6">
              {/* Challenge */}
              <div className="p-5 rounded-xl bg-rose-950/10 border border-rose-900/30">
                <div className="flex items-center gap-2 mb-2 text-rose-400 text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  The Core Challenge & Friction Point
                </div>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Strategic Solution */}
              <div className="p-5 rounded-xl bg-emerald-950/15 border border-emerald-800/30">
                <div className="flex items-center gap-2 mb-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" />
                  The Strategic Framework & Execution
                </div>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'deliverables' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs uppercase font-mono-code text-zinc-400 tracking-wider mb-3">
                  Tangible Deliverables Produced
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {project.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="w-6 h-6 rounded-md bg-zinc-800 flex items-center justify-center text-xs font-mono font-bold text-emerald-400">
                        {idx + 1}
                      </div>
                      <span className="text-sm font-medium text-zinc-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono-code text-zinc-400 tracking-wider mb-3">
                  Toolstack & Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.keyTools.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interactive' && (
            <div className="space-y-6">
              {/* Dynamic Interactive preview tailored per case study */}
              {project.id === 'global-quest-talent-flow' && (
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
                    <span className="text-xs font-mono-code text-emerald-400">Recruitment Candidate Sequence Simulator</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/40">Active Flow</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                      <div className="text-xs font-semibold text-zinc-300 mb-1">Step 1: First Touch Telecall</div>
                      <p className="text-[12px] text-zinc-400">Personalized pitch tailored to technical experience + salary parity confirmation.</p>
                      <div className="mt-2 text-[11px] font-mono text-emerald-400">Avg Conv: 68%</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                      <div className="text-xs font-semibold text-zinc-300 mb-1">Step 2: Targeted Email Cadence</div>
                      <p className="text-[12px] text-zinc-400">Role JD, company vision video, and 1-click calendar interview scheduling.</p>
                      <div className="mt-2 text-[11px] font-mono text-emerald-400">Open Rate: 74%</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                      <div className="text-xs font-semibold text-zinc-300 mb-1">Step 3: Post-Interview Prep</div>
                      <p className="text-[12px] text-zinc-400">Automated feedback follow-up within 24 hours & onboarding paperwork pack.</p>
                      <div className="mt-2 text-[11px] font-mono text-emerald-400">Retention: 98%</div>
                    </div>
                  </div>
                </div>
              )}

              {project.id === 'madar-associates-tax-portal' && (
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
                    <span className="text-xs font-mono-code text-sky-400 flex items-center gap-1.5">
                      <FileSpreadsheet className="w-4 h-4" />
                      Excel Audit Variance Model Preview
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800/40">Audit Engine</span>
                  </div>
                  
                  <div className="overflow-x-auto text-xs font-mono">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800 text-zinc-400">
                          <th className="py-2 px-3">Client Code</th>
                          <th className="py-2 px-3">GST Category</th>
                          <th className="py-2 px-3">Taxable Value</th>
                          <th className="py-2 px-3">Reconciliation</th>
                          <th className="py-2 px-3">Compliance Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-850 text-zinc-300">
                        <tr>
                          <td className="py-2 px-3 text-emerald-400">CL-2024-08</td>
                          <td className="py-2 px-3">GSTR-3B / 1</td>
                          <td className="py-2 px-3">₹14,50,000</td>
                          <td className="py-2 px-3 text-emerald-400">0.00% Variance</td>
                          <td className="py-2 px-3"><span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 text-[10px]">Verified & Filed</span></td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 text-emerald-400">CL-2024-19</td>
                          <td className="py-2 px-3">GSTR-9 Annual</td>
                          <td className="py-2 px-3">₹82,40,000</td>
                          <td className="py-2 px-3 text-emerald-400">0.00% Variance</td>
                          <td className="py-2 px-3"><span className="px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-300 text-[10px]">Verified & Filed</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {project.id === 'aura-eco-brand-campaign' && (
                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
                    <span className="text-xs font-mono-code text-amber-400">Award-Winning Brand System Palette</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800/40">1st Place Strategy</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <div className="w-full h-12 rounded bg-[#2d4a3e] mb-2 border border-zinc-700" />
                      <div className="text-xs font-semibold text-zinc-200">Forest Pine</div>
                      <div className="text-[11px] text-zinc-500 font-mono">#2D4A3E</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <div className="w-full h-12 rounded bg-[#e8dec8] mb-2 border border-zinc-700" />
                      <div className="text-xs font-semibold text-zinc-200">Raw Linen</div>
                      <div className="text-[11px] text-zinc-500 font-mono">#E8DEC8</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <div className="w-full h-12 rounded bg-[#d97706] mb-2 border border-zinc-700" />
                      <div className="text-xs font-semibold text-zinc-200">Warm Amber</div>
                      <div className="text-[11px] text-zinc-500 font-mono">#D97706</div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <div className="w-full h-12 rounded bg-[#18181b] mb-2 border border-zinc-700" />
                      <div className="text-xs font-semibold text-zinc-200">Deep Basalt</div>
                      <div className="text-[11px] text-zinc-500 font-mono">#18181B</div>
                    </div>
                  </div>
                </div>
              )}

              {/* General Project Visual Description */}
              {project.visuals && project.visuals.length > 0 && (
                <div className="space-y-3">
                  {project.visuals.map((vis, vIdx) => (
                    <div key={vIdx} className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-xs font-semibold text-zinc-200 mb-1">{vis.title}</div>
                      <p className="text-xs text-zinc-400">{vis.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer with next project switcher */}
        <div className="p-4 sm:p-5 border-t border-zinc-800 bg-zinc-900/90 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-zinc-400">
            Viewing <span className="text-zinc-200 font-medium">{project.title.split('—')[0]}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectProject(nextProject)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors"
            >
              <span>Next: {nextProject.title.split('—')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 text-xs font-medium transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
