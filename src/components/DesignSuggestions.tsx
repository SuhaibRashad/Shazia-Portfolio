import React, { useState } from 'react';
import { Palette, Sparkles, Layout, Type, MousePointer2, Smartphone, ShieldCheck, Check } from 'lucide-react';

interface DesignSuggestionsProps {
  currentAccent: string;
  onSelectAccent: (accent: { name: string; hex: string; bgClass: string; textClass: string; borderClass: string }) => void;
}

export const ACCENT_THEMES = [
  {
    name: 'Emerald Luxe (Default)',
    hex: '#10b981',
    bgClass: 'bg-emerald-500',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/50'
  },
  {
    name: 'Electric Azure',
    hex: '#38bdf8',
    bgClass: 'bg-sky-500',
    textClass: 'text-sky-400',
    borderClass: 'border-sky-500/50'
  },
  {
    name: 'Warm Amber',
    hex: '#fbbf24',
    bgClass: 'bg-amber-500',
    textClass: 'text-amber-400',
    borderClass: 'border-amber-500/50'
  },
  {
    name: 'Royal Violet',
    hex: '#c084fc',
    bgClass: 'bg-purple-500',
    textClass: 'text-purple-400',
    borderClass: 'border-purple-500/50'
  },
  {
    name: 'Coral Rose',
    hex: '#fb7185',
    bgClass: 'bg-rose-500',
    textClass: 'text-rose-400',
    borderClass: 'border-rose-500/50'
  }
];

export const DesignSuggestions: React.FC<DesignSuggestionsProps> = ({ currentAccent, onSelectAccent }) => {
  const [activeTab, setActiveTab] = useState<'palette' | 'typography' | 'ux-principles'>('palette');

  return (
    <section id="design-system" className="py-16 bg-zinc-950/60 border-y border-zinc-850 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-amber-300 text-xs font-mono-code mb-2">
              <Palette className="w-3.5 h-3.5" />
              <span>Interactive Design Architecture & Suggestions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-zinc-100">
              Curated Aesthetic Blueprint for Shazia’s Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Engineered specifically around your request for a minimalist dark-mode theme, subtle typography, and smooth responsiveness.
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start md:self-auto text-xs">
            <button
              onClick={() => setActiveTab('palette')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'palette' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Color & Accents
            </button>
            <button
              onClick={() => setActiveTab('typography')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'typography' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Typography System
            </button>
            <button
              onClick={() => setActiveTab('ux-principles')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                activeTab === 'ux-principles' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              UX & Mobile Motion
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'palette' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Interactive Theme Palette Selector */}
            <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-1">
                  Try An Interactive Accent Colorway
                </h3>
                <p className="text-xs text-zinc-400">
                  Switch accents in real time to preview subtle glow states across the case study cards and headers.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {ACCENT_THEMES.map((theme) => {
                  const isSelected = currentAccent === theme.hex;
                  return (
                    <button
                      key={theme.name}
                      onClick={() => onSelectAccent(theme)}
                      className={`p-3 rounded-xl bg-zinc-900 border transition-all text-left group cursor-pointer ${
                        isSelected
                          ? 'border-zinc-300 ring-1 ring-zinc-400'
                          : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div
                          className="w-5 h-5 rounded-full shadow-inner"
                          style={{ backgroundColor: theme.hex }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-zinc-100" />}
                      </div>
                      <div className="text-[12px] font-semibold text-zinc-200 group-hover:text-white leading-tight">
                        {theme.name.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-zinc-500 font-mono mt-0.5">{theme.hex}</div>
                    </button>
                  );
                })}
              </div>

              {/* Dark canvas breakdown */}
              <div className="pt-4 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-[#090a0c] border border-zinc-800 text-center">
                  <div className="text-xs font-semibold text-zinc-300">Base Canvas</div>
                  <div className="text-[11px] text-zinc-500 font-mono">#090A0C (95% Pitch)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#111317] border border-zinc-800 text-center">
                  <div className="text-xs font-semibold text-zinc-300">Surface Card</div>
                  <div className="text-[11px] text-zinc-500 font-mono">#111317 (+6% Brightness)</div>
                </div>
                <div className="p-3 rounded-lg bg-[#1a1d24] border border-zinc-800 text-center">
                  <div className="text-xs font-semibold text-zinc-300">Hover State</div>
                  <div className="text-[11px] text-zinc-500 font-mono">#1A1D24 (Elevated)</div>
                </div>
              </div>
            </div>

            {/* Design Suggestion Summary Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  Minimalist Visual Strategy
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  "For high-performing marketing & HR leadership, your portfolio uses <span className="text-zinc-100 font-medium">high-contrast charcoal typography</span> with micro-spacing and subtle glows, ensuring your award credentials and statistical modeling skills stand out instantly."
                </p>
              </div>

              <div className="space-y-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>No noisy saturated gradients</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Subtle 1px border contrast with 12px radii</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Generous breathing room & optical balance</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'typography' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs font-mono-code text-zinc-500 mb-2">DISPLAY HEADINGS</div>
              <div className="text-2xl font-display font-bold text-zinc-100 mb-1">Syne Geometric</div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Bold, distinctive, editorial character that conveys creative strategy and modern brand authority.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs font-mono-code text-zinc-500 mb-2">BODY & INTERFACES</div>
              <div className="text-2xl font-sans font-semibold text-zinc-100 mb-1">Plus Jakarta Sans</div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Clean, ergonomic sans-serif optimized for crisp legibility on high-DPI mobile screens and desktop monitors.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs font-mono-code text-zinc-500 mb-2">METRICS & CODE TAGS</div>
              <div className="text-2xl font-mono-code font-medium text-emerald-400 mb-1">JetBrains Mono</div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Technical precision for timelines, SPSS statistical figures, and verified credential tags.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'ux-principles' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <Smartphone className="w-5 h-5 text-emerald-400 mb-3" />
              <div className="text-sm font-semibold text-zinc-200 mb-1">Mobile-First Touch Precision</div>
              <p className="text-xs text-zinc-400">
                Minimum 44px touch targets, collapsible drawer navigation, and horizontal scroll containment.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <MousePointer2 className="w-5 h-5 text-sky-400 mb-3" />
              <div className="text-sm font-semibold text-zinc-200 mb-1">Subtle Hover Interactions</div>
              <p className="text-xs text-zinc-400">
                Smooth 200ms ease transitions, card lift effects, and glowing border highlights on interactive triggers.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800">
              <Layout className="w-5 h-5 text-amber-400 mb-3" />
              <div className="text-sm font-semibold text-zinc-200 mb-1">Smooth Scroll Anchor Physics</div>
              <p className="text-xs text-zinc-400">
                Seamless in-page navigation between Projects, Experience, Skills, Awards, and Contact without jarring jumps.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
