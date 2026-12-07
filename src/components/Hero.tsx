import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Globe from '@/components/ui/3d-orb';
import { PROFILE_DATA } from '../data/profile';
import { getNextRoleIndex } from '../utils/portfolioLogic';

interface HeroProps {
  customProfileImage?: string;
}

export const Hero: React.FC<HeroProps> = ({ customProfileImage }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => getNextRoleIndex(prev, PROFILE_DATA.cyclingRoles.length));
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const currentRole = PROFILE_DATA.cyclingRoles[roleIndex];
  const activePortrait = customProfileImage || PROFILE_DATA.profileImageUrl;

  useEffect(() => {
    setImgError(false);
  }, [activePortrait]);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Full-Cover 3D Orb Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="w-full h-full opacity-30 dark:opacity-45">
          <Globe className="w-full h-full" interactiveHint={false} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50/85 via-slate-50/55 to-slate-50/30 dark:from-[#07090E]/85 dark:via-[#07090E]/50 dark:to-[#07090E]/25" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero Grid (items-stretch for balanced columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Quiet Unboxed Kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 mb-4">
                <span>{PROFILE_DATA.degree}</span>
                <span aria-hidden="true">·</span>
                <span>Available for AI/ML &amp; Python Engineering Roles</span>
              </div>

              {/* Primary Name Headline */}
              <h1
                className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE_DATA.fullName}
              </h1>

              {/* Static Role + Animated Cycling Specialization */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-6">
                <span className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400">
                  Specializing as a
                </span>
                <div className="relative inline-flex items-center min-w-[260px] h-8">
                  <span
                    key={currentRole}
                    className="font-display text-lg sm:text-xl font-semibold text-blue-600 dark:text-blue-400 whitespace-nowrap transition-all duration-200"
                  >
                    {currentRole}
                  </span>
                </div>
              </div>

              {/* Short Professional Introduction */}
              <p className="text-base sm:text-[1.05rem] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[62ch] mb-8">
                {PROFILE_DATA.shortIntro}
              </p>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/resume.pdf?download=1"
                  download="Penumalle_Jaya_Naga_Rajeswari_Resume.pdf"
                  className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Social Media Links & Direct Contact */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE_DATA.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    aria-label="Email Penumalle Jaya Naga Rajeswari"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {PROFILE_DATA.email}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Profile Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full flex-1 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex flex-col justify-end min-h-[380px] lg:min-h-full shadow-lg">
              {!imgError ? (
                <img
                  src={activePortrait}
                  alt={`${PROFILE_DATA.fullName} — ${PROFILE_DATA.headlineRole}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
                  <Sparkles className="w-10 h-10 text-blue-400 mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">{PROFILE_DATA.fullName}</p>
                  <p className="text-xs text-slate-300 mt-1">{PROFILE_DATA.headlineRole}</p>
                </div>
              )}

              {/* Measured Contrast Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
                <p className="text-xs font-mono text-blue-300 tracking-wide">
                  {PROFILE_DATA.headlineRole}
                </p>
                <p className="font-display text-lg font-semibold text-white mt-0.5">
                  {PROFILE_DATA.fullName}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Python · Machine Learning · LLM &amp; RAG Architectures · Data Science
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Proof Strip Below Hero Split */}
        <div className="mt-14 pt-10 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROFILE_DATA.summaryMetrics.map((metric) => (
            <div
              key={metric.label}
              className="p-5 rounded-xl bg-white/95 dark:bg-[#0C101A]/95 border border-slate-200/80 dark:border-slate-800/80"
            >
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                {metric.label}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
