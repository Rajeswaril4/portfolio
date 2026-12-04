import type { ProjectItem } from '../utils/portfolioLogic';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'alveonex-lung-segmentation',
    index: '01',
    title: 'AlveoNex',
    subtitle: 'Automated Lung Segmentation Using Deep Learning',
    shortDescription:
      'Deep learning application that automatically segments left and right lung regions from chest X-ray images using U-Net architecture with CLAHE contrast enhancement, achieving a 97.47% Dice score with Streamlit web deployment.',
    fullDescription:
      'Developed AlveoNex, a deep learning-based application that automatically segments left and right lung regions from chest X-ray images using the U-Net architecture. Implemented image preprocessing techniques such as CLAHE (Contrast Limited Adaptive Histogram Equalization) for contrast enhancement, data augmentation, and morphological post-processing to improve segmentation quality. Evaluated model performance using Dice Similarity Coefficient and Intersection over Union (IoU), achieving a 97.47% Dice score in the reported test run. Integrated a Streamlit web application that allows users to upload chest X-ray images, visualize predicted lung masks and overlays, and download segmentation results.',
    problemStatement:
      'Manual delineation of lung boundaries in chest X-rays is time-consuming, prone to inter-observer variability, and acts as a bottleneck in automated computer-aided pulmonary diagnosis.',
    architectureHighlights: [
      'U-Net deep convolutional neural network with contracting encoder and expanding decoder with skip connections for high-resolution segmentation.',
      'Advanced preprocessing pipeline applying CLAHE contrast enhancement, normalized resizing, and data augmentation.',
      'Morphological post-processing filtering spurious noise and producing clean bilateral lung contour masks.',
      'High statistical performance achieving a 97.47% Dice Similarity Coefficient on test radiograph datasets.',
      'Streamlit web application allowing doctors/researchers to upload X-rays, toggle side-by-side masks and colored overlays, and export results.',
    ],
    keyOutcomes: [
      '97.47% Dice Similarity Coefficient achieved on benchmark test X-rays',
      'Automated bilateral lung segmentation powered by TensorFlow & Keras U-Net',
      'Image preprocessing with CLAHE contrast enhancement & morphological post-processing',
      'Interactive Streamlit web app for instant radiograph upload, mask overlay & download',
    ],
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'U-Net',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Streamlit',
    ],
    categories: ['Machine Learning', 'AI / LLM', 'Data Science', 'Python Development'],
    image: '/images/project-alveonex.png',
    githubUrl: 'https://github.com/Rajeswaril4/AlveoNex-Deep-Learning-Lung-Segmentation.git',
    liveDemoUrl: 'https://alveonex-deep-learning-lung-segmentation-sfuwrmwgdkmrlawhk7xgh.streamlit.app/',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Radiograph Sample for U-Net Segmentation',
      sampleInputs: [
        {
          label: 'Chest Radiograph: Standard PA Projection (Bilateral Lung Scan)',
          input: 'Modality: Chest X-Ray (PA) · Preprocessing: CLAHE (clipLimit=2.0) · Input Size: 512x512x1',
          outputSummary: 'Bilateral Lung Segmentation Complete · Left & Right Lung Masks Delineated',
          confidenceOrMetric: 'Dice Similarity Coefficient: 97.47% · Intersection over Union (IoU): 95.12%',
          pipelineSteps: [
            '1. CLAHE Contrast Normalization applied to enhance thoracic rib-lung boundaries',
            '2. Feedforward inference through 4-stage U-Net encoder-decoder with skip connections',
            '3. Morphological closing applied to seal contour holes and generate binary mask',
            '4. Color-coded overlay rendered in Streamlit UI with 1-click PNG mask export',
          ],
        },
        {
          label: 'Chest Radiograph: Low-Contrast Pulmonary Scan',
          input: 'Modality: Mobile Digital Radiograph · Preprocessing: Adaptive Histogram Equalization · Input Size: 512x512',
          outputSummary: 'Enhanced Segmentation Complete · Suppressed Mediastinal & Costophrenic Artifacts',
          confidenceOrMetric: 'Dice Similarity Coefficient: 97.10% · High Boundary Adherence',
          pipelineSteps: [
            '1. Adaptive intensity stretching and contrast equalization applied',
            '2. U-Net segmentation isolating left and right pulmonary lobes',
            '3. Metric validation computed against expert radiologist ground truth',
          ],
        },
      ],
    },
  },
  {
    id: 'amazon-shopping-intelligence-rag',
    index: '02',
    title: 'Amazon AI Shopping Intelligence Assistant',
    subtitle: 'LLM & RAG E-Commerce Discovery, Review Synthesis & Policy Q&A',
    shortDescription:
      'Conversational shopping intelligence platform built with Python, Streamlit, LLM, RAG, and ChromaDB for semantic product search, multi-review sentiment synthesis, and policy-grounded question answering.',
    fullDescription:
      'Built an intelligent e-commerce decision copilot that moves beyond keyword filters by indexing product specifications, verified customer reviews, and marketplace return/warranty policies inside ChromaDB. Using Retrieval-Augmented Generation (RAG) and LLMs within an interactive Streamlit interface, users can compare products naturally, audit real buyer pros/cons, and receive accurate answers grounded in store policies.',
    problemStatement:
      'Online shoppers struggle to synthesize hundreds of conflicting product reviews and buried marketplace policy clauses when evaluating high-consideration purchases.',
    architectureHighlights: [
      'Vector embedding and indexing pipeline storing product metadata, customer review chunks, and policy documents in ChromaDB.',
      'Semantic similarity retrieval retrieving top-k relevant product and review passages for user queries.',
      'LLM synthesis engine generating grounded product recommendations, aggregated review sentiment pros/cons, and citation-backed policy answers.',
      'Interactive Streamlit frontend featuring real-time query routing between Product Search, Review Analysis, and Policy Q&A modes.',
    ],
    keyOutcomes: [
      'Semantic product search & multi-attribute recommendation via ChromaDB',
      'Automated customer review aggregation & aspect sentiment synthesis',
      'Hallucination-resistant policy-based Q&A grounded in retrieved clauses',
    ],
    technologies: ['Python', 'Streamlit', 'LLM', 'RAG', 'ChromaDB'],
    categories: ['AI / LLM', 'Python Development', 'Data Science'],
    image: '/images/project-shopping-rag.jpg',
    githubUrl: 'https://github.com/Rajeswaril4/AmazonAIAssistantChatbot.git',
    liveDemoUrl: 'https://amazonaiassistantchatbot-nmdidr7naosd3wbthus4af.streamlit.app/',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Shopping Intelligence Query',
      sampleInputs: [
        {
          label: 'Query A: Semantic Product & Review Synthesis',
          input: '"Recommend a noise-cancelling headphone under $250 for long coding sessions and summarize what verified buyers say about ear-cup comfort."',
          outputSummary: 'Top Match Retrieved · 89% Positive Comfort Consensus across 140+ indexed review chunks',
          confidenceOrMetric: 'ChromaDB Top-K Retrieval (k=6) · Cosine Similarity: 0.88',
          pipelineSteps: [
            '1. Query Embedding & ChromaDB Vector Search across catalog + review collection',
            '2. Aspect Sentiment Aggregation: Acoustic isolation (92% positive), Clamp comfort (89% positive)',
            '3. Grounded LLM Recommendation synthesized in Streamlit UI',
          ],
        },
        {
          label: 'Query B: Policy-Based Question Answering',
          input: '"If an electronics item arrives with a defective battery after 18 days, what is the replacement eligibility and restocking policy?"',
          outputSummary: 'Grounded Policy Answer: Eligible for full replacement within 30-day defective electronics window (Zero restocking fee)',
          confidenceOrMetric: 'Policy Clause Citation Verified · Zero Hallucination Mode',
          pipelineSteps: [
            '1. Intent Classifier routes query to Marketplace Return & Warranty Policy index',
            '2. Retrieved Section 4.2 (Defective Electronics & Battery DOA Coverage)',
            '3. Generated step-by-step claim instructions with exact policy citations',
          ],
        },
      ],
    },
  },
  {
    id: 'animal-classification-svm',
    index: '03',
    title: 'Biological Feature-Based Animal Classification',
    subtitle: 'Multi-Class Taxonomic Prediction via Support Vector Machines',
    shortDescription:
      'Supervised Machine Learning system that classifies biological specimens into seven distinct taxonomic classes using morphological and physiological traits with hyperparameter-tuned SVM models.',
    fullDescription:
      'Developed a rigorous multi-class classification pipeline designed to categorize animals into seven biological classes (Mammal, Bird, Reptile, Fish, Amphibian, Bug, and Invertebrate) based on 16 boolean and numerical biological attributes such as hair, feathers, eggs, milk, airborne, aquatic, predator, toothed, backbone, breathes, venomous, fins, legs, tail, domestic, and catsize.',
    problemStatement:
      'Manual taxonomic classification across overlapping morphological traits is error-prone when dealing with non-linear feature interactions and class imbalance across biological specimens.',
    architectureHighlights: [
      'Comprehensive exploratory data analysis (EDA), missing-value verification, and stratified train/test splitting across 7 taxonomic classes.',
      'Feature scaling and encoding of morphological descriptors to optimize hyperplane separation in high-dimensional space.',
      'Systematic hyperparameter tuning across Linear, RBF, and Polynomial kernels (optimizing C and gamma via GridSearchCV).',
      'Detailed confusion matrix evaluation, precision/recall/F1 diagnostics per biological class, and comparison against baseline classifiers.',
    ],
    keyOutcomes: [
      '7 Biological Classes classified with high multi-class F1 consistency',
      'Hyperparameter-tuned SVM (RBF & Linear kernel evaluation)',
      'Complete data preprocessing & reproducible Scikit-learn pipeline',
    ],
    technologies: ['Python', 'Machine Learning', 'SVM', 'Scikit-learn', 'Pandas', 'NumPy'],
    categories: ['Machine Learning', 'Data Science', 'Python Development'],
    image: '/images/project-animal-classification.png',
    githubUrl: 'https://github.com/Rajeswaril4/Animal_classification.git',
    liveDemoUrl: 'https://animalclassification-fgqcr7tx5a67ty5bfk8qtw.streamlit.app/',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Specimen Feature Vector',
      sampleInputs: [
        {
          label: 'Specimen A: Aquatic Air-Breathing Predator (Dolphin)',
          input: 'hair=0, feathers=0, eggs=0, milk=1, aquatic=1, predator=1, toothed=1, backbone=1, breathes=1, fins=1, legs=0',
          outputSummary: 'Predicted Class: Class 1 — Mammal',
          confidenceOrMetric: 'SVM Decision Margin: 0.96 (RBF Kernel, C=10, gamma=0.1)',
          pipelineSteps: [
            '1. Feature Vector Normalization: 16 morphological attributes encoded',
            '2. One-vs-Rest (OvR) Hyperplane Projection across 7 taxonomic classes',
            '3. Primary positive weights: milk=1 (+2.41), backbone=1 (+1.18), breathes=1 (+0.94)',
          ],
        },
        {
          label: 'Specimen B: Oviparous Feathered Vertebrate (Falcon)',
          input: 'hair=0, feathers=1, eggs=1, milk=0, airborne=1, predator=1, toothed=0, backbone=1, breathes=1, legs=2, tail=1',
          outputSummary: 'Predicted Class: Class 2 — Bird',
          confidenceOrMetric: 'SVM Decision Margin: 0.99 (RBF Kernel, C=10, gamma=0.1)',
          pipelineSteps: [
            '1. Feature Vector Normalization: 16 morphological attributes encoded',
            '2. Support Vector Boundary Evaluation: Zero ambiguity with Reptile/Mammal planes',
            '3. Primary positive weights: feathers=1 (+3.12), airborne=1 (+1.65), legs=2 (+0.88)',
          ],
        },
      ],
    },
  },
  {
    id: 'gapfinder-ai',
    index: '04',
    title: 'GapFinder AI',
    subtitle: 'AI-Powered Student Knowledge Gap Detection & Adaptive Learning Platform',
    shortDescription:
      'Educational AI platform leveraging LLM integration and RAG to diagnose student conceptual blind spots, generate targeted diagnostic questions, and build personalized learning recommendations.',
    fullDescription:
      'Designed and implemented GapFinder AI to transform static student testing into dynamic conceptual diagnostics. By combining curriculum embeddings, Retrieval-Augmented Generation (RAG), and LLM reasoning, the platform analyzes student responses, pinpoints prerequisite knowledge gaps, generates targeted follow-up questions, and constructs individualized study pathways.',
    problemStatement:
      'Standardized assessments score final answers but fail to identify the underlying prerequisite misconceptions causing a student to struggle.',
    architectureHighlights: [
      'Curriculum knowledge base indexed with RAG so assessment questions and explanations stay strictly aligned with course syllabi.',
      'Intelligent question generation engine that dynamically adapts difficulty and focus based on prior student responses.',
      'Automated misconception analysis comparing student free-text or multi-choice reasoning against reference conceptual rubrics.',
      'Personalized learning recommendation engine outputting prioritized topic modules and remedial practice sets.',
    ],
    keyOutcomes: [
      'Automated prerequisite knowledge gap detection from assessment responses',
      'Context-aware intelligent question generation via LLM + RAG',
      'Personalized remedial study roadmaps tailored to individual learners',
    ],
    technologies: ['Python', 'LLM', 'RAG', 'Sentence Transformers', 'Prompt Engineering'],
    categories: ['AI / LLM', 'Python Development'],
    image: '/images/project-gapfinder-ai.jpg',
    githubUrl: 'https://github.com/Rajeswaril4/GapFinder-AI.git',
    liveDemoUrl: 'https://gapfinderai-ten.vercel.app?_vercel_share=lMix7CbIPWFpwMCPV1xkK8tHOKe9geeh',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Student Assessment Diagnostic Trace',
      sampleInputs: [
        {
          label: 'Diagnostic Trace 1: Machine Learning Overfitting vs. Regularization',
          input: 'Student answered: "Increasing polynomial degree always reduces test error because the model fits training points better."',
          outputSummary: 'Detected Knowledge Gap: Bias-Variance Tradeoff & Generalization Error',
          confidenceOrMetric: 'RAG Syllabus Alignment: Module 3.2 · 3 Remedial Tasks Generated',
          pipelineSteps: [
            '1. Semantic Response Evaluation against reference ML concept graph',
            '2. Identified root misconception: Confusing training loss minimization with unseen generalization',
            '3. Generated adaptive follow-up question on L2 (Ridge) regularization & validation curves',
          ],
        },
      ],
    },
  },
  {
    id: 'financial-sentiment-analysis',
    index: '05',
    title: 'Financial Sentiment Analysis',
    subtitle: 'Domain-Specific NLP & LLM Pipeline for Market Text & Earnings Insights',
    shortDescription:
      'Financial text analytics system built with Python, NLP, and LLMs to classify market sentiment across earnings releases, financial news, and analyst commentary into actionable insights.',
    fullDescription:
      'General-purpose sentiment analyzers frequently misinterpret financial terminology (e.g., "decreased operating expenses" or "liability reduction"). This project implements a domain-aware NLP and LLM sentiment pipeline in Python that processes financial news headlines, quarterly earnings statements, and market disclosures to produce accurate Bullish, Neutral, and Bearish classifications alongside key driver extraction.',
    problemStatement:
      'Lexicon-based sentiment tools fail on domain-specific financial phrasing where directional metrics and accounting terminology invert standard positive/negative polarity.',
    architectureHighlights: [
      'Financial text preprocessing pipeline handling ticker normalization, numerical percentage tokenization, and domain stop-word curation.',
      'Comparative evaluation combining classical NLP feature extraction with LLM-based zero/few-shot financial prompt engineering.',
      'Multi-class polarity classification (Positive/Bullish, Neutral, Negative/Bearish) with confidence scoring and key phrase attribution.',
      'Visual analytics summarizing sector-level sentiment shifts and narrative drivers.',
    ],
    keyOutcomes: [
      'Accurate polarity classification on nuanced financial & accounting phrasing',
      'Combined Python NLP preprocessing and structured LLM insight extraction',
      'Actionable sentiment breakdowns across news headlines and earnings snippets',
    ],
    technologies: ['Python', 'NLP', 'LLM', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    categories: ['AI / LLM', 'Data Science', 'Machine Learning'],
    image: '/images/project-financial-sentiment.jpg',
    githubUrl: 'https://github.com/Rajeswaril4/Financial_Sentiment_Recognition_Using-Recurrent_Neural-Networks.git',
    liveDemoUrl: 'https://financial-sentiment-nlp.streamlit.app',
    featured: false,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Financial Disclosure Snippet',
      sampleInputs: [
        {
          label: 'Snippet 1: Operating Margin Expansion & Debt Reduction',
          input: '"Q3 operating expenses declined 14% year-over-year while free cash flow expanded to $420M, enabling early retirement of senior debt."',
          outputSummary: 'Classification: Bullish / Positive Polarity (Score: +0.91)',
          confidenceOrMetric: 'Domain Nuance Resolved: "expenses declined" -> Positive Margin Signal',
          pipelineSteps: [
            '1. Financial Entity & Metric Extraction: Operating expenses (-14% YoY), FCF ($420M)',
            '2. Domain Polarity Resolution: Expense reduction mapped to positive operational leverage',
            '3. Generated structured insight summary for financial dashboard',
          ],
        },
      ],
    },
  },
  {
    id: 'ai-healthbot-system',
    index: '06',
    title: 'AI HealthBot',
    subtitle: 'AI-Powered Healthcare Assistance System',
    shortDescription:
      'Full-stack preliminary healthcare web application using Machine Learning for symptom-based disease prediction, precautions, specialist recommendation, Google Maps facility locator, and admin dashboard.',
    fullDescription:
      'AI HealthBot is a full-stack web application developed to provide preliminary healthcare assistance using Machine Learning. The main functionality of the application is disease prediction based on user-selected symptoms. The system processes the selected symptoms and passes them to a trained Machine Learning model to predict a possible disease. Based on the prediction, it displays the disease description, confidence score, recommended precautions and appropriate medical specialist. Developed with a React.js frontend and Python Flask backend, utilizing MySQL for storing user information, prediction history, and administrator activity logs. Implements JWT authentication and Google OAuth for social login, alongside nearby healthcare facility discovery using Google Maps and OpenStreetMap Overpass API, and an administrator dashboard for user monitoring and system activity tracking.',
    problemStatement:
      'Patients often lack quick, reliable preliminary health guidance and struggle to find nearby clinics during emergencies, while administrators need centralized oversight of clinical triage queries.',
    architectureHighlights: [
      'Trained Machine Learning model mapping user-selected symptoms to predicted conditions with confidence scores, precautions, and specialist routing.',
      'Decoupled full-stack architecture built with React.js frontend, Python Flask REST API backend, and relational MySQL datastore.',
      'Secure authentication flow integrating JSON Web Tokens (JWT) and Google OAuth social sign-in.',
      'Geospatial facility locator leveraging Google Maps API and OpenStreetMap Overpass API to discover nearby hospitals/clinics by current GPS or PIN code.',
      'Comprehensive administrative dashboard monitoring user accounts, prediction statistics, and system activity audit logs.',
    ],
    keyOutcomes: [
      'ML symptom-based disease prediction with confidence scores & precautions',
      'Geospatial healthcare discovery via Google Maps & OpenStreetMap',
      'Full-stack architecture with React.js, Flask, MySQL, JWT & Google OAuth',
      'Interactive admin dashboard for user and prediction activity monitoring',
    ],
    technologies: [
      'Python',
      'Flask',
      'React.js',
      'MySQL',
      'Machine Learning',
      'Scikit-learn',
      'JWT',
      'Google OAuth',
      'Google Maps API',
      'OpenStreetMap',
    ],
    categories: ['Machine Learning', 'Python Development', 'Data Science'],
    image: '/images/project-healthbot.jpg',
    githubUrl: 'https://github.com/Rajeswaril4/AI_Healthchatbot.git',
    featured: true,
    year: '2025',
    interactiveDemoConfig: {
      inputLabel: 'Select Clinical Symptom Profile',
      sampleInputs: [
        {
          label: 'Case 1: Viral Respiratory Syndrome',
          input: 'Selected Symptoms: ["High Fever", "Persistent Cough", "Chills", "Fatigue"], Location: "Batlapalem / Current GPS"',
          outputSummary: 'Predicted Disease: Viral Influenza · Confidence: 94.6% · Recommended Specialist: General Physician / Pulmonologist',
          confidenceOrMetric: 'Precautions: Rest, hydration, paracetamol under medical guidance · 4 Nearby Facilities Located',
          pipelineSteps: [
            '1. Multi-symptom one-hot encoding passed to Scikit-learn classification model',
            '2. Disease probability score computed (94.6% confidence) and specialist mapped',
            '3. OpenStreetMap Overpass API queried for hospitals/clinics within 5km radius',
            '4. Consultation record committed to MySQL database and logged in Admin Dashboard',
          ],
        },
        {
          label: 'Case 2: Dermatological Allergic Reaction',
          input: 'Selected Symptoms: ["Skin Rash", "Itching", "Redness", "Swelling"], Location: "Manual PIN: 533216"',
          outputSummary: 'Predicted Disease: Contact Dermatitis · Confidence: 91.2% · Recommended Specialist: Dermatologist',
          confidenceOrMetric: 'Precautions: Avoid scratching, cold compress, consult specialist · 3 Nearby Clinics Located',
          pipelineSteps: [
            '1. Extracted symptom features and matched against trained dermatological patterns',
            '2. Retrieved confidence score, precautions, and appropriate doctor specialization',
            '3. Overpass API pinpointed nearest dermatologist clinics on Google Maps view',
          ],
        },
      ],
    },
  },
];
