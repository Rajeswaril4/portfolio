import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Cloud,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Plus,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/certifications';
import { PROFILE_DATA } from '../data/profile';
import type { CertificationItem } from '../utils/portfolioLogic';

const CUSTOM_CERTS_KEY = 'pjnr_custom_certifications_v2';

export const Certifications: React.FC = () => {
  const [certifications, setCertifications] = useState<CertificationItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_CERTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CertificationItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...CERTIFICATIONS_DATA, ...parsed];
        }
      }
    } catch {
      // Ignore parse errors
    }
    return CERTIFICATIONS_DATA;
  });

  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [modalTab, setModalTab] = useState<'document' | 'summary'>('document');
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Certificate Form State
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newCategory, setNewCategory] = useState('AI & Machine Learning');
  const [newSkills, setNewSkills] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newCredentialUrl, setNewCredentialUrl] = useState('');
  const [newDriveUrl, setNewDriveUrl] = useState('');
  const [newUploadedDataUrl, setNewUploadedDataUrl] = useState('');
  const [newFileType, setNewFileType] = useState<'image' | 'pdf' | undefined>(undefined);
  const [fileName, setFileName] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setShowAddModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openCertModal = (cert: CertificationItem) => {
    setSelectedCert(cert);
    if (cert.hasPdfDocument || cert.certificateImage) {
      setModalTab('document');
    } else {
      setModalTab('summary');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    setNewFileType(isPdf ? 'pdf' : 'image');

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setNewUploadedDataUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newOrg.trim()) {
      setFormError('Please provide both the certification title and issuing organization.');
      return;
    }

    const isUploadedPdf = newFileType === 'pdf' && Boolean(newUploadedDataUrl);
    const isUploadedImage = newFileType === 'image' && Boolean(newUploadedDataUrl);

    const customItem: CertificationItem = {
      id: `custom-cert-${Date.now()}`,
      title: newTitle.trim(),
      organization: newOrg.trim(),
      issueDate: newDate.trim() || 'Verified Credential',
      credentialId: `CRED-${Date.now().toString(36).toUpperCase()}`,
      category: newCategory.trim() || 'Professional Certification',
      skillsCovered: newSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary:
        newSummary.trim() ||
        `Professional certification in ${newTitle.trim()} issued by ${newOrg.trim()}.`,
      certificateFileUrl: isUploadedPdf
        ? newUploadedDataUrl
        : newCredentialUrl.trim() || '/certificates/custom-certificate.pdf',
      verificationNote: `Issued by ${newOrg.trim()} to ${PROFILE_DATA.fullName}.`,
      credentialUrl: newCredentialUrl.trim() || undefined,
      cloudDriveUrl: newDriveUrl.trim() || undefined,
      certificateImage: isUploadedImage ? newUploadedDataUrl : undefined,
      fileType: newFileType,
      hasPdfDocument: isUploadedPdf,
    };

    const updated = [...certifications, customItem];
    setCertifications(updated);

    try {
      const customOnly = updated.slice(CERTIFICATIONS_DATA.length);
      window.localStorage.setItem(CUSTOM_CERTS_KEY, JSON.stringify(customOnly));
    } catch {
      // Ignore storage error
    }

    setNewTitle('');
    setNewOrg('');
    setNewDate('');
    setNewSkills('');
    setNewSummary('');
    setNewCredentialUrl('');
    setNewDriveUrl('');
    setNewUploadedDataUrl('');
    setNewFileType(undefined);
    setFileName('');
    setFormError('');
    setShowAddModal(false);
  };

  const hasVisualDocument = (cert: CertificationItem) =>
    Boolean(cert.hasPdfDocument || cert.certificateImage);

  return (
    <section
      id="certifications"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
              06. Verified Credentials &amp; Cloud Archive
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Certifications &amp; Technical Credentials
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Industry and academic certifications across Artificial Intelligence, IBM SkillsBuild,
              Infosys Springboard, SmartBridge/APSCHE, Cisco, and Oracle Academy — stored in cloud
              and viewable directly below.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-[#0C101A] hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>Add Certificate</span>
          </button>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-colors shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-blue-600 dark:text-blue-400">
                        {cert.organization} · {cert.issueDate}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                  {cert.hasPdfDocument && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 shrink-0">
                      <FileText className="w-3 h-3" aria-hidden="true" />
                      <span>PDF</span>
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                  {cert.summary}
                </p>

                {cert.skillsCovered.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs font-mono text-slate-500 dark:text-slate-400">
                    {cert.skillsCovered.join(' · ')}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 truncate max-w-[200px]">
                  ID: {cert.credentialId}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {cert.cloudDriveUrl && (
                    <a
                      href={cert.cloudDriveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Stored in Google Drive Cloud"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all whitespace-nowrap shrink-0"
                    >
                      <Cloud className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      <span>Drive</span>
                    </a>
                  )}

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/80 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Verify</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => openCertModal(cert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Credential Preview Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl my-8 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  {selectedCert.organization} · {selectedCert.issueDate}
                </div>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* View Switcher Tabs when actual PDF or Image exists */}
            {hasVisualDocument(selectedCert) && (
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModalTab('document')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    modalTab === 'document'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Official Document
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('summary')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    modalTab === 'summary'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Credential Summary
                </button>
              </div>
            )}

            {/* Document Preview (PDF / Image) */}
            {modalTab === 'document' && hasVisualDocument(selectedCert) ? (
              <div className="my-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                {selectedCert.certificateImage ? (
                  <img
                    src={selectedCert.certificateImage}
                    alt={`Certificate for ${selectedCert.title}`}
                    className="w-full max-h-[480px] object-contain mx-auto"
                  />
                ) : (
                  <iframe
                    src={`${selectedCert.certificateFileUrl}#view=FitH`}
                    title={`Certificate PDF for ${selectedCert.title}`}
                    className="w-full h-[460px] sm:h-[520px]"
                  />
                )}
              </div>
            ) : (
              /* High-Fidelity Digital Credential Diploma */
              <div className="my-6 p-6 sm:p-8 rounded-xl bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900/90 dark:via-[#0E1424] dark:to-slate-900/90 border border-slate-200 dark:border-slate-800 text-center relative overflow-hidden shadow-inner">
                <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-blue-600/40" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-blue-600/40" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-blue-600/40" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-blue-600/40" />

                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 mb-3 border border-blue-600/20">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {selectedCert.organization}
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                  This certifies that
                </div>

                <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {PROFILE_DATA.fullName}
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                  has successfully completed the certification requirements for
                </div>

                <div className="font-display text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                  {selectedCert.title}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto mt-4 leading-relaxed">
                  {selectedCert.summary}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>Credential ID: {selectedCert.credentialId}</span>
                  <span>Issued: {selectedCert.issueDate}</span>
                </div>
              </div>
            )}

            {/* Competencies Validated */}
            {selectedCert.skillsCovered.length > 0 && (
              <div className="mb-5">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-2.5">
                  Competencies Validated
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCert.skillsCovered.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {selectedCert.hasPdfDocument && (
                  <>
                    <a
                      href={selectedCert.certificateFileUrl}
                      download
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                    <a
                      href={selectedCert.certificateFileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-blue-500/50 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open PDF</span>
                    </a>
                  </>
                )}

                {selectedCert.cloudDriveUrl && (
                  <a
                    href={selectedCert.cloudDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Google Drive Cloud</span>
                  </a>
                )}

                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Verify Official Credential</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Configurable Add Certification Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-cert-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="relative w-full max-w-lg my-8 rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3
                  id="add-cert-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-white"
                >
                  Add New Certification
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Add your credential, Google Drive link, or upload a certificate PDF/image to view
                  on the website.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close add certificate modal"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddCertificate} className="mt-5 space-y-4">
              {formError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="cert-title-input"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Certification Title *
                </label>
                <input
                  id="cert-title-input"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Deep Learning Specialization / AWS Certified"
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cert-org-input"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Issuing Organization *
                  </label>
                  <input
                    id="cert-org-input"
                    type="text"
                    required
                    value={newOrg}
                    onChange={(e) => setNewOrg(e.target.value)}
                    placeholder="e.g., Coursera / Infosys / IBM"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cert-date-input"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Issue Date / Year
                  </label>
                  <input
                    id="cert-date-input"
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="e.g., Jul 2025"
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cert-url-input"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Official Verification URL
                  </label>
                  <input
                    id="cert-url-input"
                    type="url"
                    value={newCredentialUrl}
                    onChange={(e) => setNewCredentialUrl(e.target.value)}
                    placeholder="https://credly.com/..."
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cert-drive-input"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Google Drive Cloud Link
                  </label>
                  <input
                    id="cert-drive-input"
                    type="url"
                    value={newDriveUrl}
                    onChange={(e) => setNewDriveUrl(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Upload Certificate File / Image */}
              <div>
                <label
                  htmlFor="cert-file-input"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Upload Certificate Document / Image (Optional)
                </label>
                <label
                  htmlFor="cert-file-input"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 bg-slate-50/50 dark:bg-slate-900/50 transition-colors"
                >
                  <Upload className="w-4 h-4 text-slate-400" />
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {fileName ? fileName : 'Choose PDF or image (PNG, JPG) to preview'}
                  </span>
                  <input
                    id="cert-file-input"
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="cert-skills-input"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Key Skills Covered (comma-separated)
                </label>
                <input
                  id="cert-skills-input"
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="e.g., Neural Networks, PyTorch, Model Deployment"
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="cert-summary-input"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Brief Description
                </label>
                <textarea
                  id="cert-summary-input"
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Describe the core curriculum and competencies validated..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
                >
                  Save &amp; Display on Website
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
