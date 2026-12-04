import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { validateContactForm } from './src/utils/portfolioLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  recipientEmail: string;
}

const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'contact_inquiries.json');

function ensureMessagesStore(): StoredInquiry[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(MESSAGES_FILE)) {
      fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    return JSON.parse(raw) as StoredInquiry[];
  } catch {
    return [];
  }
}

function saveInquiry(inquiry: StoredInquiry): StoredInquiry[] {
  const current = ensureMessagesStore();
  const updated = [inquiry, ...current];
  try {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  } catch {
    // Fallback if filesystem is read-only
  }
  return updated;
}

function generateResumePdfBuffer(): Buffer {
  const lines = [
    'PENUMALLE JAYA NAGA RAJESWARI',
    'AI/ML Engineer | Python Developer',
    'Email: jnrajeswari2004@gmail.com | LinkedIn: linkedin.com/in/penumalle-jaya-naga-rajeswari',
    'GitHub: github.com/penumalle-rajeswari',
    '--------------------------------------------------------------------------------',
    'EDUCATION',
    '1. B.Tech in Artificial Intelligence and Data Science (2023 - 2026)',
    '   Focus: Machine Learning, Deep Learning, Data Science, NLP, LLM & RAG, DSA',
    '2. Diploma in Engineering - Polytechnic (2020 - 2023)',
    '   Focus: C, C++, Java, Web Technologies (HTML5, CSS3, JS), Relational Databases',
    '3. Secondary School Certificate (SSC / Class X) (Completed 2020)',
    '   Focus: Quantitative Mathematics, Physical Sciences & Computer Fundamentals',
    '--------------------------------------------------------------------------------',
    'TECHNICAL SKILLS',
    'Programming Languages : Python, Java, C, C++, SQL',
    'Web Development       : HTML5, CSS3, JavaScript, React.js',
    'Backend & Databases   : Flask, MySQL, MongoDB, FastAPI, REST APIs',
    'Tools & Core CS       : Git/GitHub, Data Structures, Algorithms, VS Code, Jupyter, Streamlit',
    'AI & Machine Learning : LLM, RAG, Prompt Engineering, ChromaDB, Scikit-learn, SVM, Pandas, NumPy',
    '--------------------------------------------------------------------------------',
    'KEY AI/ML & PYTHON PROJECTS',
    '1. Biological Feature-Based Animal Classification (ML | SVM | Scikit-learn)',
    '   - Multi-class classification of biological specimens into 7 classes using SVM.',
    '   - Executed data preprocessing, feature scaling, and GridSearchCV hyperparameter tuning.',
    '2. AI Health Chatbot / EHR Assistant (Python | Flask | ML | MySQL)',
    '   - Clinical workflow assistant with medical image analysis and automated clinical note generation.',
    '   - Integrated automated ICD-10 diagnostic coding, patient dashboard, and report generation.',
    '3. Amazon AI Shopping Intelligence Assistant (Python | Streamlit | LLM | RAG | ChromaDB)',
    '   - Semantic product search, recommendation, review sentiment synthesis, and policy Q&A.',
    '4. GapFinder AI (LLM | RAG | Adaptive Assessment)',
    '   - AI-powered student knowledge gap detection platform with personalized learning pathways.',
    '5. Financial Sentiment Analysis (Python | NLP | LLM)',
    '   - Financial text & news sentiment classification and market insight extraction.',
    '6. Liver Cirrhosis Prediction System (Python | Machine Learning | Scikit-learn)',
    '   - Predictive healthcare analytics system stratifying clinical liver cirrhosis biomarkers.',
    '--------------------------------------------------------------------------------',
    'CERTIFICATIONS',
    '- Infosys Springboard : Artificial Intelligence',
    '- Infosys Springboard : Artificial Intelligence Primer Certification',
    '- Oracle Academy      : Java Programming',
    '- Cisco / OpenEDG     : PCAP - Programming Essentials in Python',
  ];

  const escapePdfText = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  let contentStream = 'BT\n/F1 10 Tf\n50 760 Td\n14 TL\n';
  lines.forEach((line, index) => {
    if (index === 0) {
      contentStream += `/F1 14 Tf\n(${escapePdfText(line)}) Tj\nT*\n/F1 10 Tf\n`;
    } else {
      contentStream += `(${escapePdfText(line)}) Tj\nT*\n`;
    }
  });
  contentStream += 'ET\n';

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf-8')} >>\nstream\n${contentStream}endstream\nendobj\n`
  );
  objects.push(
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n'
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf-8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf-8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf-8');
}

function ensurePublicResumePdf() {
  const publicDir = path.join(__dirname, 'public');
  const imagesDir = path.join(publicDir, 'images');
  const resumePath = path.join(publicDir, 'resume.pdf');

  try {
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }
    if (!fs.existsSync(resumePath)) {
      fs.writeFileSync(resumePath, generateResumePdfBuffer());
    }
  } catch {
    // Ignore write errors in read-only environments
  }
}

async function startServer() {
  ensurePublicResumePdf();
  ensureMessagesStore();

  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Serve dynamic or static resume PDF with explicit download support
  app.get('/resume.pdf', (req, res) => {
    const publicResumePath = path.join(__dirname, 'public', 'resume.pdf');
    const shouldDownload = req.query.download === '1';

    res.setHeader('Content-Type', 'application/pdf');
    if (shouldDownload) {
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="Penumalle_Jaya_Naga_Rajeswari_Resume.pdf"'
      );
    } else {
      res.setHeader(
        'Content-Disposition',
        'inline; filename="Penumalle_Jaya_Naga_Rajeswari_Resume.pdf"'
      );
    }

    if (fs.existsSync(publicResumePath)) {
      res.sendFile(publicResumePath);
    } else {
      res.send(generateResumePdfBuffer());
    }
  });

  // Working Backend Contact API
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body ?? {};
    const validation = validateContactForm({ name, email, subject, message });

    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        error: 'Validation failed. Please check the highlighted fields.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const inquiry: StoredInquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
      recipientEmail: 'jnrajeswari2004@gmail.com',
    };

    const allInquiries = saveInquiry(inquiry);

    res.status(201).json({
      ok: true,
      inquiry,
      totalStored: allInquiries.length,
      deliveryMessage: `Inquiry ${inquiry.id} recorded and routed for Penumalle Jaya Naga Rajeswari (jnrajeswari2004@gmail.com).`,
    });
  });

  app.get('/api/contact/messages', (_req, res) => {
    const inquiries = ensureMessagesStore();
    res.json({
      ok: true,
      inquiries,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
