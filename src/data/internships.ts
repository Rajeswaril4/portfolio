export interface InternshipItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  period: string;
  type: string;
  badge?: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  certificateUrl?: string;
  cloudDriveUrl?: string;
  verifyUrl?: string;
  certificateId?: string;
}

export const INTERNSHIPS_DATA: InternshipItem[] = [
  {
    id: 'infosys-virtual-internship',
    index: '01',
    role: 'Infosys Virtual Internship 6.0 — AI Stream',
    company: 'Infosys Springboard',
    location: 'Remote / Virtual',
    duration: 'Aug 6 – Oct 10, 2025',
    period: 'Aug 2025 – Oct 2025',
    type: 'Virtual Internship',
    badge: 'Infosys Certified',
    description:
      'Completed Infosys Virtual Internship 6.0 (B1) in the Artificial Intelligence Stream, focusing on structured AI learning modules, mandatory practical assignments, and real-world healthcare AI engineering.',
    deliverables: [
      'Worked on AI-focused learning modules and completed mandatory technical assignments.',
      'Contributed to the AI-Powered Enhanced EHR Imaging & Documentation System project for intelligent medical imaging and automated clinical documentation.',
      'Earned Certificate of Completion issued on November 27, 2025, verifiable via Infosys Wingspan.',
    ],
    technologies: [
      'Python',
      'Artificial Intelligence',
      'Deep Learning',
      'EHR Imaging',
      'Clinical Documentation',
      'Machine Learning',
    ],
    certificateUrl: '/certificates/infosys-internship.pdf',
    cloudDriveUrl:
      'https://drive.google.com/file/d/1bHawWwaFKbfEtBm0GEs-htc3VWN4RsTM/view?usp=drivesdk',
    verifyUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'smartbridge-aiml-internship',
    index: '02',
    role: 'AI/ML Intern',
    company: 'SmartBridge Educational Services Pvt. Ltd.',
    location: 'Virtual · APSCHE Collaboration',
    duration: '2 Months',
    period: 'Jun 2024 – Aug 2024',
    type: 'Short-Term Internship',
    badge: 'APSCHE & SmartBridge',
    description:
      'Completed a 2-month Artificial Intelligence & Machine Learning short-term internship organized by SmartBridge Educational Services Pvt. Ltd. in collaboration with APSCHE and the Google for Developers India Edu Program.',
    deliverables: [
      'Completed internship in collaboration with Andhra Pradesh State Council of Higher Education (APSCHE).',
      'Gained practical experience in supervised and unsupervised Machine Learning algorithms and predictive model evaluation.',
      'Executed real-world dataset handling, data preprocessing, and exploratory analytics workflows.',
    ],
    technologies: [
      'Python',
      'Machine Learning',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Data Preprocessing',
    ],
    certificateUrl: '/certificates/smartinternz-aiml.pdf',
    cloudDriveUrl:
      'https://drive.google.com/file/d/1X0o3ZKtMumkDtdQA44h292qUx03SigwV/view?usp=drivesdk',
    certificateId: 'EXT-APSCHE_AIML-44642',
  },
];
