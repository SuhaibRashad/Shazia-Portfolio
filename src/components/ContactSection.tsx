import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Copy, Check, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-zinc-950/60 border-t border-zinc-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono-code mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-100 tracking-tight">
            Let’s Build Something Meaningful Together.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Whether you’re looking for a driven Marketing & Content Strategist, HR Specialist, or creative project collaborator, reach out directly through any of the channels below.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Email Card */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 flex flex-col justify-between group hover:border-emerald-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-emerald-400">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs font-mono transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Email Address</div>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-base sm:text-lg font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors mt-1 block break-all"
              >
                {PERSONAL_INFO.email}
              </a>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Direct inquiries for full-time roles, freelance projects, and marketing strategy discussions.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-zinc-800/60 flex items-center justify-between">
              <span className="text-[11px] text-zinc-500 font-mono">Replies within 24h</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Compose Mail</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Phone Card */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 flex flex-col justify-between group hover:border-sky-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sky-400">
                  <Phone className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white text-xs font-mono transition-colors"
                  title="Copy Phone"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Direct Phone & WhatsApp</div>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="text-base sm:text-lg font-semibold text-zinc-100 group-hover:text-sky-400 transition-colors mt-1 block"
              >
                {PERSONAL_INFO.phone}
              </a>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Available for phone consultations, exploratory calls, and WhatsApp business communications.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-zinc-800/60 flex items-center justify-between">
              <span className="text-[11px] text-zinc-500 font-mono">Mon – Sat, IST</span>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>Call Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* LinkedIn & Professional Network */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 flex flex-col justify-between group hover:border-blue-500/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-blue-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-950/40 border border-blue-900/40 text-[11px] font-mono text-blue-300">
                  Verified Profile
                </span>
              </div>
              <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Professional Network</div>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors mt-1 block"
              >
                linkedin.com/in/shazia-sulthana
              </a>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Connect on LinkedIn for endorsements, professional references, and career milestones.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-zinc-800/60 flex items-center justify-between">
              <span className="text-[11px] text-zinc-500 font-mono">1,000+ Network</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>View LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Location & Availability Banner */}
        <div className="mt-8 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-850 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 shrink-0 mt-0.5">
              <MapPin className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Base Location</div>
              <div className="text-sm font-semibold text-zinc-200 mt-0.5">
                Vijaynagar, Bangalore — 560023, Karnataka, India
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                Open to on-site roles across Bangalore tech hubs and hybrid/remote arrangements globally.
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 md:border-l md:border-zinc-800 md:pl-6">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0 mt-1.5" />
            <div>
              <div className="text-xs font-mono-code text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Current Opportunity Status</span>
              </div>
              <div className="text-sm font-semibold text-zinc-200 mt-0.5">
                Actively Seeking Full-Time Opportunities
              </div>
              <div className="text-xs text-zinc-400 mt-1">
                Targeting roles in Brand Marketing, Content Strategy, HR Talent Operations, and Digital Growth.
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
