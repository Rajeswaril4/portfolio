import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Globe2, Linkedin, Mail, Sparkles, User, X } from 'lucide-react';
import Globe from '@/components/ui/3d-orb';
import { PROFILE_DATA } from '../data/profile';
import { getNextRoleIndex } from '../utils/portfolioLogic';

interface HeroProps {
  customProfileImage?: string;
}

export const Hero: React.FC<HeroProps> = ({ customProfileImage }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [showcaseMode, setShowcaseMode] = useState<'portrait' | 'orb'>('portrait');
  const [fullscreenOrbOpen, setFullscreenOrbOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => getNextRoleIndex(prev, PROFILE_DATA.cyclingRoles.length));
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenOrbOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentRole = PROFILE_DATA.cyclingRoles[roleIndex];
  const activePortrait = customProfileImage || PROFILE_DATA.profileImageUrl;

  useEffect(() => {
    setImgError(false);
  }, [activePortrait, showcaseMode]);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Interactive 3D Orb Ambient Background Layer */}
      {showcaseMode === 'portrait' && !fullscreenOrbOpen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-20 dark:opacity-35"
        >
          <Globe className="w-full h-full" interactiveHint={false} />
        </div>
      )}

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
                <span>Available for AI/ML & Python Engineering Roles</span>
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

                <button
                  type="button"
                  onClick={() => setFullscreenOrbOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white/90 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Globe2 className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Explore 3D Orb</span>
                </button>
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

          {/* Right Column: Editorial Portrait & Interactive 3D Orb Switcher */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full flex-1 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 flex flex-col justify-end min-h-[380px] lg:min-h-full">
              {/* Segmented View Switcher on Top-Right of Card */}
              <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-700/80">
                <button
                  type="button"
                  onClick={() => setShowcaseMode('portrait')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcaseMode === 'portrait'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <User className="w-3 h-3" aria-hidden="true" />
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowcaseMode('orb')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcaseMode === 'orb'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Globe2 className="w-3 h-3" aria-hidden="true" />
                  <span>3D Orb View</span>
                </button>
              </div>

              {showcaseMode === 'portrait' ? (
                <>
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
                      Python · Machine Learning · LLM & RAG Architectures · Data Science
                    </p>
                  </div>
                </>
              ) : (
                <div className="relative w-full h-full min-h-[380px] flex-1 bg-[#05070D]">
                  <Globe className="absolute inset-0 w-full h-full" interactiveHint={false} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 pointer-events-none">
                    <p className="text-xs font-mono text-blue-300">
                      Interactive Three.js Neural Globe
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Drag on the canvas to rotate · Atmospheric GLSL shader &amp; dynamic color states
                    </p>
                  </div>
                </div>
              )}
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

      {/* Fullscreen Interactive 3D Orb Modal (DemoOne Experience) */}
      {fullscreenOrbOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive 3D Orb Fullscreen Explorer"
          className="fixed inset-0 z-50 bg-black overflow-hidden"
        >
          <Globe className="fixed top-0 left-0 w-full h-full z-0" interactiveHint={true} />

          {/* Unified Bottom Control Dock (Zero Viewport Occlusion per Three.js guidelines) */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 px-5 py-3 rounded-xl bg-slate-900/95 border border-slate-700 text-white shadow-2xl">
            <div className="text-xs">
              <span className="font-display font-semibold">{PROFILE_DATA.fullName}</span>
              <span className="mx-2 text-slate-500">·</span>
              <span className="font-mono text-blue-400">Interactive 3D Orb</span>
            </div>
            <button
              type="button"
              onClick={() => setFullscreenOrbOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
