import React from 'react';
import { GraduationCap, Code2, Cpu, Database } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
            01. About Me
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            About Me
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Passionate Artificial Intelligence & Machine Learning Graduate | Python Backend Developer
          </p>
        </div>

        {/* Clean, Simple Main About Card - Removed side cards */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 shadow-xs">
          {/* Degree & Education Sub-banner */}
          <div className="flex items-start gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {PROFILE_DATA.degree}
              </h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                BVCE, Odalarevu (2023 - 2026) · <span className="font-mono text-blue-600 dark:text-blue-400 font-semibold">Current CGPA: 8.22</span>
              </p>
            </div>
          </div>

          {/* User's Exact About Me Paragraphs */}
          <div className="py-7 space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Bottom Highlights Bar */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/50 dark:border-blue-800/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Cpu className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Machine Learning
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Scikit-learn · Predictive Analytics
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/50 dark:border-blue-800/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Database className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Generative AI & RAG
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  LLMs · AI Chatbots
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/50 dark:border-blue-800/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Code2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Python Backend
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Python · Flask · MySQL
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
