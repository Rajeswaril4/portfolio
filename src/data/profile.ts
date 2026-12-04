export interface ProfileData {
  fullName: string;
  shortBrandName: string;
  headlineRole: string;
  cyclingRoles: string[];
  degree: string;
  shortIntro: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  profileImageUrl: string;
  fallbackGeneratedPortrait: string;
  aboutParagraphs: string[];
  focusAreas: {
    index: string;
    title: string;
    description: string;
    metricsOrTools: string;
  }[];
  summaryMetrics: {
    value: string;
    label: string;
    detail: string;
  }[];
}

export const PROFILE_DATA: ProfileData = {
  fullName: 'Penumalle Jaya Naga Rajeswari',
  shortBrandName: 'P. J. N. Rajeswari',
  headlineRole: 'AI/ML Engineer | Python Developer',
  cyclingRoles: [
    'AI/ML Engineer',
    'Python Developer',
    'Machine Learning Enthusiast',
    'Backend Developer',
  ],
  degree: 'B.Tech in Artificial Intelligence & Data Science',
  shortIntro:
    'Passionate Artificial Intelligence and Machine Learning graduate with a strong interest in Python Backend Development, Machine Learning, and Generative AI, building practical applications that solve real-world problems.',
  location: 'India',
  email: 'jnrajeswari2004@gmail.com',
  githubUrl: 'https://github.com/Rajeswaril4',
  linkedinUrl: 'https://www.linkedin.com/in/jnrajewari/',
  resumeUrl: '/resume.pdf',
  profileImageUrl: '/images/profile.png',
  fallbackGeneratedPortrait: '/images/profile.png',
  aboutParagraphs: [
    'I am a passionate Artificial Intelligence and Machine Learning graduate with a strong interest in Python Backend Development, Machine Learning, and Generative AI. I enjoy building practical applications that solve real-world problems using modern technologies.',
    'I have hands-on experience working with Python, Flask, MySQL, Pandas, NumPy, Scikit-learn, and Large Language Models (LLMs). I have developed projects involving AI-powered chatbots, predictive analytics, and Retrieval-Augmented Generation (RAG) systems.',
    'I am a quick learner, problem solver, and enthusiastic developer who continuously explores new technologies and looks forward to contributing to innovative projects while growing as a software professional.',
  ],
  focusAreas: [
    {
      index: '01',
      title: 'Machine Learning & Predictive Modeling',
      description:
        'End-to-end feature engineering, data preprocessing, cross-validation, and hyperparameter tuning for classification and regression systems.',
      metricsOrTools: 'Scikit-learn · SVM · Random Forest · Logistic Regression',
    },
    {
      index: '02',
      title: 'LLM Applications & RAG Architectures',
      description:
        'Context-grounded question answering, semantic retrieval pipelines, review synthesis, and adaptive knowledge diagnostics.',
      metricsOrTools: 'LLM · RAG · ChromaDB · Sentence Transformers · Prompt Engineering',
    },
    {
      index: '03',
      title: 'Python Backend & Data Engineering',
      description:
        'Building modular REST APIs, database-backed healthcare workflows, and interactive data science interfaces.',
      metricsOrTools: 'Python · Flask · FastAPI · MySQL · SQL · Streamlit',
    },
    {
      index: '04',
      title: 'Exploratory Data Science & NLP',
      description:
        'Statistical analysis, domain sentiment classification, and high-clarity visual storytelling across financial and biological datasets.',
      metricsOrTools: 'NumPy · Pandas · Matplotlib · Seaborn · NLP',
    },
  ],
  summaryMetrics: [
    {
      value: 'B.Tech',
      label: '  Artificial Intelligence & Data Science',
      detail: 'BVCE, Odalarevu (2023 - 2026) · CGPA: 8.22',
    },
    {
      value: '6',
      label: 'End-to-End AI/ML Projects',
      detail: 'Spanning Healthcare AI, E-Commerce RAG, EdTech & Financial NLP',
    },
    {
      value: '9',
      label: 'Verified Certifications',
      detail: 'Infosys Springboard, IBM SkillsBuild, SmartBridge, Cisco & Oracle',
    },
    {
      value: '25+',
      label: 'Core Tools & Libraries',
      detail: 'Python, Scikit-learn, RAG, ChromaDB, Flask, FastAPI & SQL',
    },
  ],
};
