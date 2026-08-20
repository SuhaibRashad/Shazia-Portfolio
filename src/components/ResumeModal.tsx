import React, { useRef } from 'react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION_LIST, AWARDS_LIST, SKILL_CATEGORIES, WORKSHOPS_AND_CERTIFICATIONS } from '../data/portfolioData';
import { X, Download, Printer, Copy, Check, MapPin, Mail, Phone, Linkedin, Award, Briefcase, GraduationCap, Sparkles } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [copied, setCopied] = React.useState(false);

  const handleCopyText = () => {
    const resumeText = `
SHAZIA SULTHANA
Marketing, Content Strategy & HR Professional
Vijaynagar, Bangalore 560023 | ${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone} | ${PERSONAL_INFO.linkedin}

PROFESSIONAL PROFILE:
${PERSONAL_INFO.summary}

PROFESSIONAL EXPERIENCE:
1. Global Quest Technologies - HR & Social Media Intern (Dec 2023 – Apr 2024)
- Spearheaded candidate outreach and engagement via telecalling, targeted email workflows, and follow-up strategies.
- Promoted job openings and increased visibility for key organizational hiring campaigns.
- Coordinated interview scheduling, employee onboarding sessions, and maintained centralized HR databases.
- Collaborated across multi-functional teams to streamline recruitment workflows and client communications.
- Winner of Best Intern Award.

2. Madar and Associates - Marketing & Tax Intern (Aug 2023 – Oct 2024)
- Managed end-to-end client communications and coordinated the secure collection of financial records.
- Assisted in tax documentation and GST filing operations with high accuracy and attention to detail.
- Analyzed financial data and structured internal compliance reports using Advanced MS Excel.
- Supported internal recruitment drives by managing job postings and initial candidate screenings.

EDUCATION:
- Bachelor of Business Administration (BBA) - Bishop Cotton Women's Christian College (2022–2025) | Score: 84.5%
- Commerce Stream (PUC / Class 12) - Venkat International Public School (2020–2022) | Score: 74.5%

KEY ACCOMPLISHMENTS & AWARDS:
- Best Intern Award - Global Quest Technologies
- 1st Prize: Marketing Event – SJBIT Management Fest
- 1st Prize: Advertising Competition – BGSCET MBA Fest
- 1st Prize: Customer & Manager Interviewing – BGSCET MBA Fest
- Treasurer: BCWCC Management Department (2024–2025)
- 2nd Prize: HR Management Event – Presidency College Fest
- Best Manager Coordinator: Varnika 2.0 Fest

LANGUAGES: English, Hindi, Kannada, Tamil
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="resume-modal-sheet"
        className="relative w-full max-w-4xl bg-[#111317] border border-zinc-850 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="text-sm font-display font-bold text-zinc-100">
              Shazia Sulthana — Official Verified Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors"
              title="Copy Plain Text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 transition-colors"
              title="Print / Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Body Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-[#0d0f12] text-zinc-200 space-y-8 flex-1 font-sans">
          
          {/* Header Card */}
          <div className="pb-6 border-b border-zinc-800">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
                  SHAZIA SULTHANA
                </h1>
                <p className="text-sm font-medium text-emerald-400 mt-0.5">
                  Marketing, Content Strategy & HR Professional
                </p>
              </div>

              <div className="text-xs text-zinc-400 space-y-1 font-mono-code sm:text-right">
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Vijaynagar, Bangalore 560023</span>
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Phone className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <Linkedin className="w-3.5 h-3.5 text-zinc-500" />
                  <span>linkedin.com/in/shazia-sulthana</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Summary */}
          <div>
            <h2 className="text-xs uppercase font-mono-code font-bold text-emerald-400 tracking-wider mb-2">
              PROFESSIONAL PROFILE
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-900/40 p-4 rounded-xl border border-zinc-850">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs uppercase font-mono-code font-bold text-emerald-400 tracking-wider mb-4">
              PROFESSIONAL EXPERIENCE
            </h2>
            
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-sm text-zinc-100">{exp.role}</span>
                      <span className="text-zinc-400 ml-2 font-medium">— {exp.company}</span>
                    </div>
                    <span className="text-zinc-500 font-mono-code">{exp.period}</span>
                  </div>

                  <ul className="list-disc list-outside pl-4 space-y-1.5 text-xs text-zinc-300">
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Accomplishments & Awards */}
          <div>
            <h2 className="text-xs uppercase font-mono-code font-bold text-amber-400 tracking-wider mb-3">
              KEY ACCOMPLISHMENTS & AWARDS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AWARDS_LIST.map((award) => (
                <div key={award.id} className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-850 text-xs">
                  <div className="font-bold text-zinc-100 flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-950 text-amber-300 border border-amber-800/40">
                      {award.rank}
                    </span>
                    <span>{award.title}</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-1">{award.event}</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">{award.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
            {/* Education */}
            <div>
              <h2 className="text-xs uppercase font-mono-code font-bold text-emerald-400 tracking-wider mb-3">
                EDUCATION
              </h2>
              <div className="space-y-4">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={idx} className="text-xs space-y-0.5">
                    <div className="font-bold text-zinc-100">{edu.degree}</div>
                    <div className="text-zinc-400">{edu.institution}</div>
                    <div className="text-[11px] font-mono-code text-emerald-400">
                      {edu.period} | Score: {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Skills & Languages */}
            <div>
              <h2 className="text-xs uppercase font-mono-code font-bold text-emerald-400 tracking-wider mb-3">
                SKILLS & LANGUAGES
              </h2>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-zinc-400 font-medium">Digital & Analytics: </span>
                  <span className="text-zinc-200">Digital Marketing, SEO, CMS, SPSS (IBM), Advanced MS Excel</span>
                </div>
                <div>
                  <span className="text-zinc-400 font-medium">Management & HR: </span>
                  <span className="text-zinc-200">Content Strategy, Client Relations, Event Management, Recruitment</span>
                </div>
                <div>
                  <span className="text-zinc-400 font-medium">Languages: </span>
                  <span className="text-zinc-200">English, Hindi, Kannada, Tamil</span>
                </div>
                <div>
                  <span className="text-zinc-400 font-medium">Interests: </span>
                  <span className="text-zinc-200">Content Creation, Photography, Video Editing, Crafts, Travel</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-900 flex items-center justify-between text-xs text-zinc-400">
          <span>Document generated from verified curriculum vitae</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 font-medium transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
