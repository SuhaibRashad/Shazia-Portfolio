import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Heart, Sparkles, MapPin, Mail, Phone, Linkedin } from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07080a] border-t border-zinc-850/80 py-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-850">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-display font-bold text-zinc-100 text-xs">
                SS
              </div>
              <span className="font-display font-bold text-zinc-200 text-sm">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-xs text-zinc-500 max-w-md">
              Marketing, Content Strategy & HR Professional based in Bangalore. Focused on building high-impact brand campaigns and efficient people operations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a href="#projects" className="text-zinc-400 hover:text-zinc-200 transition-colors">Case Studies</a>
            <a href="#experience" className="text-zinc-400 hover:text-zinc-200 transition-colors">Experience</a>
            <a href="#skills" className="text-zinc-400 hover:text-zinc-200 transition-colors">Skills</a>
            <a href="#awards" className="text-zinc-400 hover:text-zinc-200 transition-colors">Awards</a>
            <button onClick={onOpenResume} className="text-emerald-400 hover:text-emerald-300 transition-colors">Resume</button>
            <a href="#contact" className="text-zinc-400 hover:text-zinc-200 transition-colors">Contact</a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            title="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Designed with minimalist aesthetics and smooth typography.
          </div>
          <div className="flex items-center gap-3">
            <span>Bangalore 560023, India</span>
            <span>•</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-zinc-300 transition-colors">{PERSONAL_INFO.email}</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
