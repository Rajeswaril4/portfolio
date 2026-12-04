export interface SkillItem {
  name: string;
  shortLabel?: string;
  proficiencyLabel: 'Core Specialization' | 'Production Ready' | 'Applied Proficiency';
  appliedContext: string;
  featured?: boolean;
}

export interface SkillCategoryGroup {
  id: string;
  index: string;
  category: string;
  summary: string;
  skills: SkillItem[];
}

export const SKILLS_DATA: SkillCategoryGroup[] = [
  {
    id: 'web-development',
    index: '01',
    category: 'Web Development',
    summary:
      'Building responsive, accessible, and interactive frontend user interfaces for AI dashboards and full-stack web platforms.',
    skills: [
      {
        name: 'HTML5',
        shortLabel: 'HTML',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Semantic document structure, accessible form controls, and structured clinical/analytics templates.',
      },
      {
        name: 'CSS3',
        shortLabel: 'CSS',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Responsive Flexbox and Grid layouts, dark/light theme systems, and modern utility-first styling.',
      },
      {
        name: 'React.js',
        shortLabel: 'REACT JS',
        featured: true,
        proficiencyLabel: 'Production Ready',
       appliedContext:
          'Component-driven SPA architecture, React Hooks, state management, and interactive AI/ML web interfaces.',
      },
    ],
  },
  {
    id: 'backend-databases',
    index: '02',
    category: 'Backend & Cloud',
    summary:
      'Serving machine learning models and managing structured relational and document data stores.',
    skills: [
      {
        name: 'Git/GitHub',
        shortLabel: 'GITHUB',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Version control, branching workflows, collaborative code reviews, and documented project repositories.',
      },
      {
        name: 'Node.js',
        shortLabel: 'NODE JS',
        featured: true,
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Asynchronous runtime environments, full-stack tooling, and scalable REST server microservices.',
      },
      {
        name: 'MongoDB',
        shortLabel: 'MONGODB',
        featured: true,
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'NoSQL document store for flexible JSON schemas, unstructured metadata logging, and scalable application backends.',
      },
      {
        name: 'Flask',
        shortLabel: 'FLASK',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Full-stack Python web server powering the AI Health Chatbot, EHR clinical note generator, and REST endpoints.',
      },
      {
        name: 'MySQL',
        shortLabel: 'MYSQL',
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Relational database modeling for patient electronic health records (EHR), ICD-10 lookup tables, and transactional storage.',
      },
    ],
  },
  {
    id: 'programming-languages',
    index: '03',
    category: 'Programming Languages',
    summary:
      'Multi-paradigm programming across AI/ML pipelines, object-oriented software engineering, and systems-level problem solving.',
    skills: [
      {
        name: 'Python',
        shortLabel: 'PYTHON',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Primary language across all ML models, LLM/RAG pipelines, Flask backends, and data analysis (PCAP Certified).',
      },
      {
        name: 'Java',
        shortLabel: 'JAVA',
        featured: true,
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Object-oriented programming, collections framework, exception handling, and modular application design (Oracle Academy Certified).',
      },
      {
        name: 'SQL',
        shortLabel: 'SQL',
        featured: true,
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Relational schema design, complex joins, analytical aggregations, and clinical EHR persistence.',
      },
    ],
  },
  {
    id: 'ai-generative-ai',
    index: '04',
    category: 'AI / Generative AI',
    summary:
      'Context-grounded Large Language Model applications, semantic vector search, and adaptive learning assistants.',
    skills: [
      {
        name: 'LLM',
        shortLabel: 'LLM',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Integrating Large Language Models for clinical summarization, shopping intelligence, and EdTech.',
      },
      {
        name: 'RAG',
        shortLabel: 'RAG',
        featured: true,
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Retrieval-Augmented Generation pipelines grounding LLM outputs in verified domain documents.',
      },
      {
        name: 'ChromaDB',
        shortLabel: 'CHROMADB',
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Persistent vector database indexing for product catalogs, customer reviews, and syllabus chunks.',
      },
      {
        name: 'Sentence Transformers',
        shortLabel: 'TRANSFORMERS',
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Dense semantic text embeddings for similarity search and student knowledge gap clustering.',
      },
    ],
  },
  {
    id: 'machine-learning-data-science',
    index: '05',
    category: 'Machine Learning & Data Science',
    summary:
      'Supervised learning algorithms, statistical preprocessing, hyperparameter tuning, and diagnostic visualization.',
    skills: [
      {
        name: 'Scikit-learn',
        shortLabel: 'SCIKIT-LEARN',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'End-to-end ML pipelines, GridSearchCV hyperparameter tuning, feature scaling, and cross-validation.',
      },
      {
        name: 'SVM, Random Forest & Classification',
        shortLabel: 'MACHINE LEARNING',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Multi-class biological classification (7 classes) and clinical liver cirrhosis risk stratification.',
      },
      {
        name: 'Regression & Logistic Regression',
        shortLabel: 'PREDICTIVE MODELS',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Continuous and probabilistic predictive modeling with calibrated evaluation metrics (ROC-AUC, F1).',
      },
      {
        name: 'NumPy & Pandas',
        shortLabel: 'NUMPY & PANDAS',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Vectorized numerical computing, tabular data wrangling, missing-value imputation, and feature engineering.',
      },
      {
        name: 'Matplotlib & Seaborn',
        shortLabel: 'DATA VIZ',
        proficiencyLabel: 'Production Ready',
        appliedContext:
          'Statistical distribution plots, correlation heatmaps, confusion matrices, and visual storytelling.',
      },
    ],
  },
  {
    id: 'tools-other',
    index: '06',
    category: 'Tools & DSA',
    summary:
      'Core computer science fundamentals (Data Structures & Algorithms), IDEs, and developer workflows.',
    skills: [
      {
        name: 'VS Code & Jupyter Notebook',
        shortLabel: 'VS CODE',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Primary IDE and interactive notebook workflow for Python debugging, exploratory data analysis, and model training.',
      },
      {
        name: 'Streamlit',
        shortLabel: 'STREAMLIT',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Interactive Python web UI framework used for the Amazon AI Shopping Intelligence Assistant and ML demos.',
      },
      {
        name: 'Data Structures',
        shortLabel: 'DATA STRUCTURES',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Arrays, linked lists, stacks, queues, trees, heaps, hash tables, and graph representations.',
      },
      {
        name: 'Algorithms',
        shortLabel: 'ALGORITHMS',
        proficiencyLabel: 'Core Specialization',
        appliedContext:
          'Sorting, searching, recursion, dynamic programming, greedy algorithms, and Big-O complexity optimization.',
      },
    ],
  },
];
