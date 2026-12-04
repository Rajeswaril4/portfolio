import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Search,
  X,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import {
  PROJECT_CATEGORIES,
  filterProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { ProjectCard } from './ProjectCard';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedSampleIdx, setSelectedSampleIdx] = useState(0);

  const filteredProjects = filterProjects(PROJECTS_DATA, selectedCategory, searchQuery);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenProject = (project: ProjectItem) => {
    setSelectedSampleIdx(0);
    setActiveProject(project);
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
              04. Featured Engineering Work
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              AI, Machine Learning & Python Projects
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Explore end-to-end systems across supervised classification, healthcare AI assistants,
              RAG e-commerce discovery, adaptive EdTech, and financial NLP.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72 shrink-0">
            <label htmlFor="project-search" className="sr-only">
              Search projects by technology or title
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech (e.g., RAG, SVM)..."
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Interactive Category Segmented Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#0C101A] border border-slate-200/80 dark:border-slate-800/80 rounded-xl mb-10 w-fit"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={handleOpenProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No projects match "{searchQuery}" in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Projects');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Detail & Interactive Architecture Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Project {activeProject.index} · {activeProject.categories.join(' · ')}
                </div>
                <h3
                  id="modal-project-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1"
                >
                  {activeProject.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {activeProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="py-6 space-y-6">
              {/* Problem & Overview separated by whitespace and hairline divider */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
                <div>
                  <h4 className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    Solution Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeProject.fullDescription}
                  </p>
                </div>
              </div>

              {/* Technical Architecture Highlights */}
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Architecture & Implementation Details</span>
                </h4>
                <ul className="space-y-2.5">
                  {activeProject.architectureHighlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Pipeline Trace Simulator */}
              {activeProject.interactiveDemoConfig.sampleInputs.length > 0 && (
                <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                      <Cpu className="w-4 h-4" aria-hidden="true" />
                      <span>Interactive Pipeline Trace Preview</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {activeProject.interactiveDemoConfig.sampleInputs.map((sample, idx) => (
                        <button
                          key={sample.label}
                          type="button"
                          onClick={() => setSelectedSampleIdx(idx)}
                          className={`px-2.5 py-1 text-xs font-mono rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            selectedSampleIdx === idx
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          Sample {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(() => {
                    const trace =
                      activeProject.interactiveDemoConfig.sampleInputs[selectedSampleIdx] ??
                      activeProject.interactiveDemoConfig.sampleInputs[0];
                    return (
                      <div className="space-y-3 text-xs font-mono bg-slate-50 dark:bg-slate-900/70 p-4 rounded-xl">
                        <div>
                          <div className="text-slate-500 dark:text-slate-400 mb-1">{trace.label}</div>
                          <div className="text-slate-800 dark:text-slate-200">{trace.input}</div>
                        </div>
                        <div className="space-y-1 text-slate-600 dark:text-slate-300">
                          {trace.pipelineSteps.map((step, sIdx) => (
                            <div key={sIdx}>{step}</div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="font-semibold text-blue-600 dark:text-blue-300">{trace.outputSummary}</span>
                          <span className="text-slate-500 dark:text-slate-400">{trace.confidenceOrMetric}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Technologies Stack */}
              <div className="pt-2">
                <div className="text-xs font-semibold text-slate-900 dark:text-white mb-1.5">
                  Technologies Used
                </div>
                <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  {activeProject.technologies.join(' · ')}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {activeProject.liveDemoUrl && (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeProject.liveDemoUrl
                      ? 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                      : 'text-white bg-blue-600 hover:bg-blue-500'
                  }`}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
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
