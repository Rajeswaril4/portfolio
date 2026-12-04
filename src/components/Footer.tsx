import React, { useState } from 'react';
import { BookOpen, Github, Linkedin, Mail, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';

export const Footer: React.FC = () => {
  const [showGuideModal, setShowGuideModal] = useState(false);

  return (
    <footer className="py-12 bg-white dark:bg-[#07090E] text-slate-600 dark:text-slate-400">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div>
            <div className="font-display text-base font-bold text-slate-900 dark:text-white">
              {PROFILE_DATA.fullName}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {PROFILE_DATA.headlineRole} · {PROFILE_DATA.degree}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Asset &amp; Profile Customization Guide</span>
            </button>

            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              aria-label="Email"
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <p>© {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-slate-900 dark:hover:text-slate-300">
              Home
            </a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-slate-300">
              Projects
            </a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-slate-300">
              Skills
            </a>
            <a href="#certifications" className="hover:text-slate-900 dark:hover:text-slate-300">
              Certifications
            </a>
            <a href="/resume.pdf?download=1" download className="hover:text-slate-900 dark:hover:text-slate-300">
              Resume PDF
            </a>
          </div>
        </div>
      </div>

      {/* Asset & Profile Customization Instructions Modal */}
      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="asset-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3
                  id="asset-guide-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-white"
                >
                  Portfolio Asset &amp; Link Customization Guide
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Step-by-step instructions for updating your photos, resume PDF, certificates, and
                  project URLs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Close customization guide"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="py-5 space-y-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  1. Profile Photo &amp; Banner Image
                </h4>
                <p>
                  Place your personal photo at <code className="font-mono text-blue-600 dark:text-blue-400">public/images/profile.jpg</code> (and optional banner at <code className="font-mono text-blue-600 dark:text-blue-400">public/images/banner.jpg</code>), then update <code className="font-mono">profileImageUrl: &apos;/images/profile.jpg&apos;</code> in <code className="font-mono">src/data/profile.ts</code>.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  2. Resume PDF File
                </h4>
                <p>
                  Replace <code className="font-mono text-blue-600 dark:text-blue-400">public/resume.pdf</code> with your latest PDF resume. Both the Navigation Bar and Hero section &ldquo;Download Resume&rdquo; buttons automatically serve <code className="font-mono">/resume.pdf</code>.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  3. Project Links &amp; Thumbnails
                </h4>
                <p>
                  Open <code className="font-mono text-blue-600 dark:text-blue-400">src/data/projects.ts</code> to update <code className="font-mono">githubUrl</code>, <code className="font-mono">liveDemoUrl</code>, or <code className="font-mono">image</code> for any of the 6 projects.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">
                  4. Certificate Files &amp; Adding New Certifications
                </h4>
                <p>
                  Place certificate PDFs or images inside <code className="font-mono text-blue-600 dark:text-blue-400">public/certificates/</code> and update <code className="font-mono">src/data/certifications.ts</code>, or use the interactive &ldquo;+ Add Certificate&rdquo; button directly in the Certifications section.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
