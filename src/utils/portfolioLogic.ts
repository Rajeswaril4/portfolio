export type ProjectCategory =
  | 'All Projects'
  | 'Machine Learning'
  | 'AI / LLM'
  | 'Python Development'
  | 'Data Science';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  architectureHighlights: string[];
  keyOutcomes: string[];
  technologies: string[];
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  image: string;
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  year: string;
  interactiveDemoConfig: {
    inputLabel: string;
    sampleInputs: { label: string; input: string; outputSummary: string; confidenceOrMetric: string; pipelineSteps: string[] }[];
  };
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialId: string;
  category: string;
  skillsCovered: string[];
  summary: string;
  certificateFileUrl: string;
  verificationNote: string;
  credentialUrl?: string;
  cloudDriveUrl?: string;
  certificateImage?: string;
  fileType?: 'pdf' | 'image';
  hasPdfDocument?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Machine Learning',
  'AI / LLM',
  'Python Development',
  'Data Science',
];

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery: string = ''
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === 'All Projects' || project.categories.includes(category);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.shortDescription,
      ...project.technologies,
      ...project.categories,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const trimmedName = (input.name ?? '').trim();
  const trimmedEmail = (input.email ?? '').trim();
  const trimmedSubject = (input.subject ?? '').trim();
  const trimmedMessage = (input.message ?? '').trim();

  if (!trimmedName) {
    errors.name = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please specify a subject for your inquiry.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getNextRoleIndex(currentIndex: number, totalRoles: number): number {
  if (totalRoles <= 0) return 0;
  return (currentIndex + 1) % totalRoles;
}

export function resolveInitialTheme(
  savedTheme: string | null,
  prefersDark: boolean
): 'dark' | 'light' {
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function filterEducationByStage<T extends { stage: 'B.Tech' | 'Diploma' | 'Schooling' }>(
  items: T[],
  stage: 'All' | 'B.Tech' | 'Diploma' | 'Schooling'
): T[] {
  if (stage === 'All') {
    return items;
  }
  return items.filter((item) => item.stage === stage);
}

