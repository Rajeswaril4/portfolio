import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { validateContactForm, type ContactFormInput } from '../utils/portfolioLogic';

interface SubmittedReceipt {
  id: string;
  name: string;
  email: string;
  subject: string;
  createdAt: string;
  deliveryMessage: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const handleChange = (
    field: keyof ContactFormInput,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(data.error || 'Unable to send message right now. Please try again.');
        setSubmitting(false);
        return;
      }

      setReceipt({
        id: data.inquiry.id,
        name: data.inquiry.name,
        email: data.inquiry.email,
        subject: data.inquiry.subject,
        createdAt: data.inquiry.createdAt,
        deliveryMessage: data.deliveryMessage,
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      setFieldErrors({});
    } catch {
      setServerError(
        `Network error while submitting to server. You can also reach out directly at ${PROFILE_DATA.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
                05. Get in Touch
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Discuss AI/ML Engineering & Python Opportunities
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Whether you are recruiting for an AI/ML Engineer, Python Developer, or Data Science
                role—or wish to collaborate on an LLM/RAG project—feel free to send a message or
                connect directly.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3.5 pt-2">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="p-4 rounded-xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-colors flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Email Address
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate font-mono">
                    {PROFILE_DATA.email}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-colors flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    LinkedIn Profile
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    linkedin.com/in/penumalle-jaya-naga-rajeswari
                  </div>
                </div>
              </a>

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-colors flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    GitHub Profile
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    github.com/penumalle-rajeswari
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Backend-Connected Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Messages are validated and recorded directly on the portfolio backend server.
              </p>

              {receipt && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs space-y-1">
                      <div className="font-semibold text-sm">
                        Message Delivered — Reference {receipt.id}
                      </div>
                      <p>{receipt.deliveryMessage}</p>
                      <p className="font-mono text-emerald-700 dark:text-emerald-300/90">
                        From: {receipt.name} ({receipt.email}) · Subject: {receipt.subject}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-start gap-2.5 text-xs"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g., Priya Sharma"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="e.g., recruiter@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="e.g., AI/ML Engineer Interview Opportunity"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {fieldErrors.subject && (
                    <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share details about the role, project, or technical discussion..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    All fields marked with * are required.
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
