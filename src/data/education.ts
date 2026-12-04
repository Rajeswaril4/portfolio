export interface EducationItem {
  id: string;
  index: string;
  stage: 'B.Tech' | 'Diploma' | 'Schooling';
  levelTitle: string;
  degreeOrQualification: string;
  specialization: string;
  institution: string;
  boardOrUniversity: string;
  duration: string;
  status: string;
  scoreSummary: string;
  scoreLabel: string;
  scoreValue: string;
  description: string;
  coursework: string[];
  keyHighlights: string[];
}

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'btech-cse',
    index: '01',
    stage: 'B.Tech',
    levelTitle: 'Undergraduate Degree (B.Tech)',
    degreeOrQualification: 'B.Tech in Computer Science and Engineering',
    specialization: 'Computer Science and Engineering',
    institution: 'BVCE, Odalarevu',
    boardOrUniversity: 'Bonam Venkata Chalamayya Engineering College, JNTUK',
    duration: '2023 - 2026',
    status: 'Pursuing (2023 - 2026)',
    scoreSummary: 'Current CGPA: 8.22',
    scoreLabel: 'Current CGPA',
    scoreValue: '8.22',
    description:
      'Bachelor of Technology in Computer Science and Engineering with advanced specialization in Artificial Intelligence, Machine Learning, Data Structures, and Software Architecture.',
    coursework: [
      'Machine Learning & Data Science',
      'Data Structures & Algorithms',
      'Database Management Systems (MySQL & MongoDB)',
      'Artificial Intelligence & Deep Learning',
      'Object-Oriented Programming with Python & Java',
      'Operating Systems & Computer Networks',
    ],
    keyHighlights: [
      'Maintained consistent academic excellence with a current CGPA of 8.22.',
      'Developed real-world AI/ML applications including AI Health Chatbots and RAG shopping assistants.',
    ],
  },
  {
    id: 'diploma-computer-engineering',
    index: '02',
    stage: 'Diploma',
    levelTitle: 'Technical Diploma (Polytechnic)',
    degreeOrQualification: 'Diploma in Computer Engineering',
    specialization: 'Computer Engineering',
    institution: 'BVCITS, Batlapalem',
    boardOrUniversity: 'State Board of Technical Education & Training',
    duration: '2020 - 2023',
    status: 'Completed with Distinction',
    scoreSummary: 'Percentage: 81.72%',
    scoreLabel: 'Percentage',
    scoreValue: '81.72%',
    description:
      'Three-year polytechnic engineering diploma in Computer Engineering providing extensive laboratory training in programming, algorithms, web technologies, and database engineering.',
    coursework: [
      'Programming in Python & Java',
      'Data Structures & Algorithms',
      'Web Technologies (HTML, CSS)',
      'Relational Database Systems (SQL)',
      'Computer Systems & Hardware Architecture',
    ],
    keyHighlights: [
      'Graduated with an outstanding academic record of 94.25%.',
      'Demonstrated high proficiency in core programming and algorithmic design.',
    ],
  },
  {
    id: 'secondary-schooling',
    index: '03',
    stage: 'Schooling',
    levelTitle: 'Secondary Education (10th Grade / SSC)',
    degreeOrQualification: 'Secondary Education (10th Grade)',
    specialization: 'General Sciences & Mathematics',
    institution: 'Z.P.P. High School, Gollavilli',
    boardOrUniversity: 'Board of Secondary Education, AP',
    duration: '2020',
    status: 'Completed with Distinction',
    scoreSummary: 'Percentage: 88.00%',
    scoreLabel: 'Percentage',
    scoreValue: '88.00%',
    description:
      'Secondary school education completed with top-tier academic honors, building strong mathematical and logical foundations.',
    coursework: [
      'Mathematics (Algebra & Geometry)',
      'Physical Sciences & Natural Sciences',
      'Analytical Problem Solving',
      'English & Social Studies',
    ],
    keyHighlights: [
      'Achieved a phenomenal 88.00% in 10th Grade Board Examinations.',
      'Consistently ranked as top academic performer in mathematics and sciences.',
    ],
  },
];
