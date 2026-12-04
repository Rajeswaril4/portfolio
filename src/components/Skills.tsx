import React, { useState, useMemo } from 'react';
import { SKILLS_DATA, SkillItem } from '../data/skills';
import { getSkillIconComponent } from './SkillIcons';
import { Layers, Search, X } from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Extract all distinct skills across all groups
  const allSkills = useMemo(() => {
    const list: (SkillItem & { category: string; categoryId: string })[] = [];
    const seen = new Set<string>();

    for (const group of SKILLS_DATA) {
      for (const skill of group.skills) {
        if (!seen.has(skill.name)) {
          seen.add(skill.name);
          list.push({ ...skill, category: group.category, categoryId: group.id });
        }
      }
    }
    return list;
  }, []);

  // Filter skills according to active tab and search query
  const displayedSkills = useMemo(() => {
    let result = allSkills;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return allSkills.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          (s.shortLabel && s.shortLabel.toLowerCase().includes(q)) ||
          s.category.toLowerCase().includes(q)
      );
    }

    if (selectedTab === 'featured') {
      result = allSkills.filter((s) => s.featured);
    } else if (selectedTab !== 'all') {
      result = allSkills.filter((s) => s.categoryId === selectedTab);
    }

    return result;
  }, [allSkills, selectedTab, searchQuery]);

  return (
    <section
      id="skills"
      className="py-20 lg:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header - Matching entire website color and font */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400 mb-2">
              05. Technical Stack & Proficiencies
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              What I do
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Core technologies, frameworks, and tools I work with across AI/ML engineering, full-stack development, and modern databases.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search skill (e.g. Python, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-slate-100 dark:bg-[#0C101A] border border-slate-200/80 dark:border-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 mb-10 bg-slate-100 dark:bg-[#0C101A] border border-slate-200/80 dark:border-slate-800/80 rounded-xl w-fit">
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'featured' && !searchQuery}
            onClick={() => {
              setSelectedTab('featured');
              setSearchQuery('');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedTab === 'featured' && !searchQuery
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Featured
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedTab === 'all' && !searchQuery}
            onClick={() => {
              setSelectedTab('all');
              setSearchQuery('');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedTab === 'all' && !searchQuery
                ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Skills ({allSkills.length})
          </button>
          {SKILLS_DATA.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedTab === group.id && !searchQuery}
              onClick={() => {
                setSelectedTab(group.id);
                setSearchQuery('');
              }}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedTab === group.id && !searchQuery
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Main Grid Wrapper with Left Accent & Right Indicator */}
        <div className="flex items-center justify-between gap-4 lg:gap-6">
          {/* Left Vertical "Skills" Badge */}
          <div className="hidden md:flex flex-col items-center justify-center self-stretch py-4">
            <div className="flex items-center gap-2 [writing-mode:vertical-lr] rotate-180">
              <span className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500">
                Skills
              </span>
              <span className="w-0.5 h-6 bg-blue-600 dark:bg-blue-400 rounded-full" />
            </div>
          </div>

          {/* Central Icon Cards Grid - Simple Display, No Descriptive Matter */}
          <div className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {displayedSkills.map((skill) => {
                const IconComponent = getSkillIconComponent(skill.name);
                const displayTitle = skill.shortLabel || skill.name.toUpperCase();

                return (
                  <div
                    key={skill.name}
                    title={`${skill.name} (${skill.category})`}
                    className="group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-[#0C101A] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 dark:hover:border-blue-500/60 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
                  >
                    {/* Official Brand SVG Icon */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-110">
                      <IconComponent className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-xs" />
                    </div>

                    {/* Skill Title - Consistent Font & Color */}
                    <span className="text-xs font-semibold tracking-wider uppercase text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-center line-clamp-1">
                      {displayTitle}
                    </span>
                  </div>
                );
              })}
            </div>

            {displayedSkills.length === 0 && (
              <div className="text-center py-16 text-slate-500">
                <Layers className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No skills found matching &ldquo;{searchQuery}&rdquo;</p>
              </div>
            )}
          </div>

          {/* Right Vertical Dash Indicator */}
          <div className="hidden lg:flex flex-col items-center justify-center gap-2 self-stretch py-4">
            <span className="w-1 h-5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span className="w-1 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-1 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-1 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-1 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      </div>
    </section>
  );
};
