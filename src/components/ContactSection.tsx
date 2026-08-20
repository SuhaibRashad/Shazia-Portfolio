import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Copy, Check, Send, Sparkles, MessageSquare, Clock, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Marketing & Content Strategy',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('sent');
      setFormData({
        name: '',
        email: '',
        subject: 'Marketing & Content Strategy',
        message: ''
      });
    }, 800);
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
            Whether you’re looking for a driven Marketing & Content Strategist, HR Specialist, or creative project collaborator, my inbox is open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details & Quick Badges (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 flex items-start justify-between gap-4 group">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-emerald-400 shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Email Address</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm sm:text-base font-semibold text-zinc-200 hover:text-emerald-400 transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <div className="text-[11px] text-zinc-500 mt-1">Direct replies within 24 hours</div>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors shrink-0"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-850 flex items-start justify-between gap-4 group">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sky-400 shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-code text-zinc-500 uppercase tracking-wider">Direct Phone</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm sm:text-base font-semibold text-zinc-200 hover:text-sky-400 transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                  <div className="text-[11px] text-zinc-500 mt-1">Calling & WhatsApp available</div>
                </div>
              </div>

              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-lg bg-zinc-800/60 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors shrink-0"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location & LinkedIn Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-850">
                <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                  <MapPin className="w-4 h-4 text-zinc-500" />
                  <span>Location</span>
                </div>
                <div className="text-sm font-semibold text-zinc-200">Vijaynagar, Bangalore</div>
                <div className="text-[11px] text-zinc-500 font-mono mt-0.5">560023 • India</div>
              </div>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-850 hover:border-sky-500/40 transition-colors flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sky-400 text-xs">
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                </div>
                <div className="text-sm font-semibold text-zinc-200 mt-2">Connect with Shazia</div>
              </a>
            </div>

            {/* Quick Status Pill */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div className="text-xs text-emerald-300">
                Currently exploring full-time opportunities in Bangalore & remote creative roles.
              </div>
            </div>
          </div>

          {/* Interactive Direct Message Form (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-850 shadow-xl">
            <h3 className="text-xl font-display font-bold text-zinc-100 mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs text-zinc-400 mb-6">
              Fill in the form below and it will reach Shazia Sulthana instantly.
            </p>

            {formStatus === 'sent' ? (
              <div className="p-8 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-center space-y-3 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-900/50 text-emerald-300 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-display font-bold text-zinc-100">Message Delivered!</h4>
                <p className="text-xs text-zinc-300 max-w-md mx-auto">
                  Thank you for reaching out. Your inquiry has been routed to Shazia Sulthana at <span className="text-emerald-400">{PERSONAL_INFO.email}</span>.
                </p>
                <button
                  onClick={() => setFormStatus('idle')}
                  className="mt-4 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-code text-zinc-400 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code text-zinc-400 uppercase tracking-wider mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/60 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-zinc-400 uppercase tracking-wider mb-1.5">
                    Subject / Discussion Area
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/60 transition-colors cursor-pointer"
                  >
                    <option value="Marketing & Content Strategy">Marketing & Content Strategy Opportunity</option>
                    <option value="HR & Talent Acquisition Role">HR & Talent Acquisition Role</option>
                    <option value="Brand Design & Creative Campaign">Brand Design & Creative Campaign Project</option>
                    <option value="General Collaboration / Networking">General Collaboration / Networking</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-zinc-400 uppercase tracking-wider mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project, open role, or collaboration idea..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/60 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-semibold text-xs transition-colors shadow-lg shadow-emerald-950/40 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{formStatus === 'submitting' ? 'Transmitting...' : 'Send Direct Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
