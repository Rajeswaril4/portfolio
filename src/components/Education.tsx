import React, { useState } from 'react';
import { GraduationCap, Award, School, BookOpen } from 'lucide-react';
import { EDUCATION_DATA } from '../data/education';
import { filterEducationByStage } from '../utils/portfolioLogic';

const STAGE_FILTERS: Array<'All' | 'B.Tech' | 'Diploma' | 'Schooling'> = [
  'All',
  'B.Tech',
  'Diploma',
  'Schooling',
];

const getStageIcon = (stage: string) => {
  switch (stage) {
    case 'Schooling':
      return School;
    case 'Diploma':
      return BookOpen;
    case 'B.Tech':
    default:
      return GraduationCap;
  }
};

export const Education: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<'All' | 'B.Tech' | 'Diploma' | 'Schooling'>('All');

  const visibleEducation = filterEducationByStage(EDUCATION_DATA, selectedStage);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
              02. Academic Progression
            </p>
            <h2
              id="education-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Education Background
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Academic qualifications from Secondary Education through Diploma to B.Tech in Computer Science and Engineering.
            </p>
          </div>

          {/* Stage Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter education by academic stage"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#0C101A] border border-slate-200/80 dark:border-slate-800/80 rounded-xl w-fit"
          >
            {STAGE_FILTERS.map((stage) => (
              <button
                key={stage}
                type="button"
                role="tab"
                aria-selected={selectedStage === stage}
                onClick={() => setSelectedStage(stage)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedStage === stage
                    ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {stage === 'All' ? 'All Stages' : stage}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Education Cards Grid - Showing only main degree, institution (duration), and score */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleEducation.map((item) => {
            const StageIcon = getStageIcon(item.stage);

            return (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {item.index}. {item.stage}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <StageIcon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Main Degree Name */}
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {item.degreeOrQualification}
                  </h3>

                  {/* Institution & Duration */}
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-2">
                    {item.institution} ({item.duration})
                  </p>
                </div>

                {/* Main Score / CGPA / Percentage Highlight */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-700 dark:text-blue-300 font-mono font-bold text-xs">
                    <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                    <span>{item.scoreSummary}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
