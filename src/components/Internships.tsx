import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Cloud,
  Download,
  ExternalLink,
  Eye,
  MapPin,
  X,
} from 'lucide-react';
import { INTERNSHIPS_DATA, type InternshipItem } from '../data/internships';

export const Internships: React.FC = () => {
  const [selectedInternshipCert, setSelectedInternshipCert] = useState<InternshipItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedInternshipCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="internships"
      aria-labelledby="internships-heading"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
            03. Practical Experience
          </p>
          <h2
            id="internships-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Internships &amp; Industrial Experience
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Verified technical internships across Artificial Intelligence, EHR Healthcare Systems,
            and Machine Learning with Infosys Springboard and SmartBridge (APSCHE).
          </p>
        </div>

        {/* Internships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {INTERNSHIPS_DATA.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Header Meta Row */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                        <Briefcase className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {item.index}. {item.type}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white pt-1">
                      {item.role}
                    </h3>

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {item.company}
                    </p>
                  </div>

                  {/* Period Badge */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-700 dark:text-blue-300 font-mono text-xs font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>{item.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>
                        {item.location} ({item.duration})
                      </span>
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed my-5">
                  {item.description}
                </p>

                {/* Deliverables / Key Work */}
                <div className="space-y-2 mb-6">
                  {item.deliverables.map((deliverable, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{deliverable}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Technologies Pills */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-800/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Certificate & Cloud Actions */}
                {(item.certificateUrl || item.cloudDriveUrl) && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {item.certificateId ? `ID: ${item.certificateId}` : 'Verified Internship Credential'}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.cloudDriveUrl && (
                        <a
                          href={item.cloudDriveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                        >
                          <Cloud className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          <span>Drive</span>
                        </a>
                      )}

                      {item.certificateUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedInternshipCert(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Internship Certificate PDF Preview Modal */}
      {selectedInternshipCert && selectedInternshipCert.certificateUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="internship-cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={() => setSelectedInternshipCert(null)}
        >
          <div
            className="relative w-full max-w-3xl my-8 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  {selectedInternshipCert.company} · {selectedInternshipCert.period}
                </div>
                <h3
                  id="internship-cert-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5"
                >
                  {selectedInternshipCert.role}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInternshipCert(null)}
                aria-label="Close internship certificate preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="my-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <iframe
                src={`${selectedInternshipCert.certificateUrl}#view=FitH`}
                title={`Certificate for ${selectedInternshipCert.role}`}
                className="w-full h-[460px] sm:h-[520px]"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={selectedInternshipCert.certificateUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={selectedInternshipCert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-blue-500/50 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Full Screen</span>
                </a>

                {selectedInternshipCert.cloudDriveUrl && (
                  <a
                    href={selectedInternshipCert.cloudDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Google Drive</span>
                  </a>
                )}

                {selectedInternshipCert.verifyUrl && (
                  <a
                    href={selectedInternshipCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verify Credential</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedInternshipCert(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
