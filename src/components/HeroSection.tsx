import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowRight, Download, Award, MapPin, Sparkles, Linkedin, Mail, CheckCircle2, TrendingUp, Users, Target } from 'lucide-react';

interface HeroSectionProps {
  onOpenResume: () => void;
  onExploreProjects: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume, onExploreProjects }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-sky-500/5 blur-[100px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability & Location Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs font-medium backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/70 border border-zinc-800 text-zinc-400 text-xs">
            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
            <span>Bangalore, India</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/70 border border-zinc-800 text-amber-300/90 text-xs font-medium">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Best Intern Award Winner</span>
          </div>
        </div>

        {/* Hero Main Heading & Typography */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-zinc-100 tracking-tight leading-[1.08] mb-6">
            Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">Creative Strategy</span> with Data-Driven Execution.
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed mb-8 max-w-3xl">
            Hi, I’m <span className="text-zinc-100 font-semibold">{PERSONAL_INFO.name}</span> — a marketing strategist, content creator, and HR specialist based in Bangalore. I design high-converting campaigns, build scalable candidate outreach funnels, and turn analytical data into measurable growth.
          </p>

          {/* Key Quick Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 max-w-3xl">
            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold text-zinc-200">Marketing & Analytics</span>
              </div>
              <p className="text-[13px] text-zinc-400">SEO, SPSS statistical modeling, GST & Advanced Excel compliance.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-semibold text-zinc-200">Content & Brand Design</span>
              </div>
              <p className="text-[13px] text-zinc-400">Visual storytelling, advertising campaigns, and photo/video editing.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700/80 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-semibold text-zinc-200">HR & Leadership</span>
              </div>
              <p className="text-[13px] text-zinc-400">Recruitment outreach, department treasury & multi-fest awards.</p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              id="hero-explore-projects-btn"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-400 text-zinc-950 font-semibold text-sm hover:bg-emerald-300 transition-all shadow-lg shadow-emerald-950/40 group cursor-pointer"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              id="hero-view-resume-btn"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 text-zinc-200 font-medium text-sm border border-zinc-800 hover:border-zinc-700 hover:text-white hover:bg-zinc-850 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>View Verified Resume</span>
            </button>

            <a
              id="hero-linkedin-link"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80 hover:border-zinc-700 transition-colors text-sm"
            >
              <Linkedin className="w-4 h-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Snapshot Metrics Bar */}
        <div className="mt-16 pt-8 border-t border-zinc-850 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-display font-bold text-zinc-100">84.5%</div>
            <div className="text-xs text-zinc-400 font-medium">BBA Score Distinction</div>
            <div className="text-[11px] text-zinc-500">Bishop Cotton College</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400">1st Prize</div>
            <div className="text-xs text-zinc-400 font-medium">Marketing & Ad Fest Winner</div>
            <div className="text-[11px] text-zinc-500">SJBIT & BGSCET Summits</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-display font-bold text-sky-400">+142%</div>
            <div className="text-xs text-zinc-400 font-medium">Recruitment Outreach Lift</div>
            <div className="text-[11px] text-zinc-500">Global Quest Tech</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-display font-bold text-purple-400">4 Langs</div>
            <div className="text-xs text-zinc-400 font-medium">Multilingual Fluency</div>
            <div className="text-[11px] text-zinc-500">English, Hindi, Kannada, Tamil</div>
          </div>
        </div>

      </div>
    </section>
  );
};
