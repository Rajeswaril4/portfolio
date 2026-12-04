import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  validateContactForm,
  getNextRoleIndex,
  resolveInitialTheme,
  filterEducationByStage,
  type ProjectItem,
} from './portfolioLogic';
import { EDUCATION_DATA } from '../data/education';
import { SKILLS_DATA } from '../data/skills';

const mockProjects: ProjectItem[] = [
  {
    id: 'animal-classification',
    index: '01',
    title: 'Biological Feature-Based Animal Classification',
    subtitle: 'Multi-Class Taxonomic Prediction with SVM',
    shortDescription: 'Machine Learning classification of animals into seven biological classes.',
    fullDescription: 'Detailed SVM model.',
    problemStatement: 'Taxonomic classification.',
    architectureHighlights: ['SVM hyperparameter tuning'],
    keyOutcomes: ['High multi-class accuracy'],
    technologies: ['Python', 'Scikit-learn', 'SVM'],
    categories: ['Machine Learning', 'Data Science'],
    image: '/test1.jpg',
    githubUrl: 'https://github.com/example/svm',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Specimen Profile',
      sampleInputs: [],
    },
  },
  {
    id: 'amazon-rag',
    index: '02',
    title: 'Amazon AI Shopping Intelligence Assistant',
    subtitle: 'RAG-Powered E-Commerce Discovery Engine',
    shortDescription: 'Product search and review synthesis using LLM, RAG, and ChromaDB.',
    fullDescription: 'Detailed RAG architecture.',
    problemStatement: 'Product discovery.',
    architectureHighlights: ['ChromaDB vector indexing'],
    keyOutcomes: ['Policy-grounded Q&A'],
    technologies: ['Python', 'Streamlit', 'LLM', 'RAG', 'ChromaDB'],
    categories: ['AI / LLM', 'Python Development'],
    image: '/test2.jpg',
    githubUrl: 'https://github.com/example/rag',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Customer Query',
      sampleInputs: [],
    },
  },
];

test('filterProjects returns all projects when category is All Projects', () => {
  const result = filterProjects(mockProjects, 'All Projects');
  assert.equal(result.length, 2);
});

test('filterProjects filters strictly by selected category', () => {
  const mlProjects = filterProjects(mockProjects, 'Machine Learning');
  assert.equal(mlProjects.length, 1);
  assert.equal(mlProjects[0].id, 'animal-classification');

  const llmProjects = filterProjects(mockProjects, 'AI / LLM');
  assert.equal(llmProjects.length, 1);
  assert.equal(llmProjects[0].id, 'amazon-rag');
});

test('filterProjects supports search query matching technologies and title', () => {
  const chromaProjects = filterProjects(mockProjects, 'All Projects', 'ChromaDB');
  assert.equal(chromaProjects.length, 1);
  assert.equal(chromaProjects[0].id, 'amazon-rag');
});

test('validateContactForm rejects empty or short fields and accepts valid input', () => {
  const invalidResult = validateContactForm({
    name: '',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.name);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.subject);
  assert.ok(invalidResult.errors.message);

  const validResult = validateContactForm({
    name: 'Recruiter Jane',
    email: 'jane@techcorp.com',
    subject: 'AI/ML Engineer Role Opportunity',
    message: 'Hello Rajeswari, we were impressed by your RAG and ML projects and would like to schedule an interview.',
  });
  assert.equal(validResult.valid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('getNextRoleIndex cycles cleanly through role array', () => {
  assert.equal(getNextRoleIndex(0, 4), 1);
  assert.equal(getNextRoleIndex(2, 4), 3);
  assert.equal(getNextRoleIndex(3, 4), 0);
});

test('resolveInitialTheme prioritizes saved preference and falls back to system preference', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
});

test('filterEducationByStage filters B.Tech, Diploma, and Schooling stages accurately', () => {
  assert.equal(filterEducationByStage(EDUCATION_DATA, 'All').length, 3);
  const btech = filterEducationByStage(EDUCATION_DATA, 'B.Tech');
  assert.equal(btech.length, 1);
  assert.equal(btech[0].stage, 'B.Tech');

  const diploma = filterEducationByStage(EDUCATION_DATA, 'Diploma');
  assert.equal(diploma.length, 1);
  assert.equal(diploma[0].stage, 'Diploma');

  const schooling = filterEducationByStage(EDUCATION_DATA, 'Schooling');
  assert.equal(schooling.length, 1);
  assert.equal(schooling[0].stage, 'Schooling');
});

test('SKILLS_DATA contains all requested Programming, Web, Backend/DB, and Tools/DSA skills', () => {
  const allSkillNames = SKILLS_DATA.flatMap((g) => g.skills.map((s) => s.name));
  for (const expected of [
    'Python',
    'Java',
    'HTML5',
    'CSS3',
    'React.js',
    'Flask',
    'MySQL',
    'MongoDB',
    'Git/GitHub',
    'Data Structures',
    'Algorithms',
  ]) {
    assert.ok(allSkillNames.includes(expected), `Missing skill: ${expected}`);
  }
});

