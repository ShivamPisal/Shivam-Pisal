import {
  GraduationCap,
  Award,
  Coffee,
  Cpu,
  Server,
  Database,
  Factory,
  ClipboardCheck,
  Atom,
  AppWindow,
  GitBranch,
  Cloud,
  Bot,
  Sparkles,
  Code2,
  Globe,
  GitFork,
  BrainCircuit
} from "lucide-react";
import { FaUniversity } from "react-icons/fa";
import smartServeDemo from "../assets/projects/smart-serve-dashboard-16x9.png";
import portfolioProjectDisplay from "../assets/projects/portfolio-homepage-demo-16x9.png";
import industrialInspectionDemo from "../assets/projects/industrial-inspection-platform-demo.png";
import documentQaAssistantDemo from "../assets/projects/document-qa-assistant-demo.png";
import personalHealthRecordsDemo from "../assets/projects/personal-health-records-demo.png";
import cloudFeedbackDashboardDemo from "../assets/projects/cloud-feedback-dashboard-demo.png";
import cloudtrimLogo from "../assets/logos/cloudtrim-technologies-logo.png";
import sitLogo from "../assets/logos/sit-logo.png";
import mindscriptLogo from "../assets/logos/mindscript-logo.png";
import awsLogo from "../assets/logos/aws-logo.png";
import scalerLogo from "../assets/logos/scaler-logo.png";
import udemyLogo from "../assets/logos/udemy-logo.png";

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export const workExperience = [
  {
    title: "Software Engineer",
    org: "CloudTrim Technologies",
    period: "Mar 2026 - Present",
    details:
      "Building full-stack and industrial software features across Java, Spring Boot, React, SQL, production and inspection workflows, PLC/OPC UA integrations, and AI-assisted development with tools like Cursor, Codex, and Claude.",
    icon: Award,
    iconClassName: "text-emerald-600",
    iconBadgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/12",
    logoImage: cloudtrimLogo,
    logoAlt: "CloudTrim Technologies logo",
    logoClassName: "text-emerald-700",
    logoBadgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/12",
  },
  {
    title: "Software Developer Intern",
    org: "CloudTrim Technologies",
    period: "Sep 2025 - Feb 2026",
    details:
      "Completed a six-month internship contributing to Java, React, SQL, and AWS work, including REST APIs, frontend components, database interactions, bug fixing, and a serverless feedback platform.",
    icon: Award,
    iconClassName: "text-blue-600",
    iconBadgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/12",
    logoImage: cloudtrimLogo,
    logoAlt: "CloudTrim Technologies logo",
    logoClassName: "text-blue-700",
    logoBadgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/12",
  },
];

export const educationTimeline = [
  {
    title: "B.Tech in Computer Science & Engineering",
    org: "Sharad Institute of Technology College of Engineering, Yadrav (Ichalkaranji)",
    period: "Dec 2021 - Jun 2025",
    details: "Focusing on core software engineering principles and full-stack development.",
    icon: GraduationCap,
    iconClassName: "text-indigo-600",
    iconBadgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/12",
    logoImage: sitLogo,
    logoAlt: "Sharad Institute of Technology logo",
    logoClassName: "text-indigo-700",
    logoBadgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/12",
  },
  {
    title: "Higher Secondary Education",
    org: "Modern Education Society, Vita",
    period: "June 2020 - Mar 2021",
    details: "Completed with a focus on science and foundational mathematics.",
    icon: GraduationCap,
    iconClassName: "text-violet-600",
    iconBadgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/12",
    logoText: "MES",
    logoIcon: FaUniversity,
    logoClassName: "text-violet-700",
    logoBadgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/12",
  },
];

export const experienceTimeline = [
  {
    title: "AWS Certified Developer Associate",
    org: "Amazon Web Services",
    period: "Ongoing",
    details: "Currently preparing for an AWS developer-focused certification covering serverless systems, cloud services, and deployment workflows.",
    icon: Award,
    iconClassName: "text-violet-600",
    iconBadgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/12",
    logoImage: awsLogo,
    logoAlt: "AWS logo",
    logoClassName: "text-[#ff9900]",
    logoBadgeClassName: "bg-orange-50 border-orange-200 dark:bg-orange-500/12",
  },
  {
    title: "Scaler Forward Deployed Engineer (FDE) Masterclass",
    org: "Scaler",
    period: "Aug 2026",
    details: "Completed Masterclass / Certificate focused on forward deployed engineering concepts and practical software delivery.",
    certificateUrl: "https://moonshot.scaler.com/s/sl/z_xW84RWlP",
    icon: Award,
    iconClassName: "text-amber-700",
    iconBadgeClassName: "bg-amber-50 border-amber-200 dark:bg-amber-500/12",
    logoImage: scalerLogo,
    logoAlt: "Scaler logo",
    logoClassName: "text-[#0052cc]",
    logoBadgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/12",
  },
  {
    title: "Full Stack Development Course",
    org: "MindScript Tech, Pune",
    period: "Dec 2024 - Aug 2025",
    details: "Industry-focused training covering rigorous backend (Java, Spring Boot, MySQL) and frontend (HTML, CSS, JavaScript, React) development.",
    certificateUrl: "https://drive.google.com/file/d/1FOoWTVCP5nS6nN-YmyGMDRlrFpN9-V_f/view?usp=drivesdk",
    icon: Award,
    iconClassName: "text-rose-600",
    iconBadgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/12",
    logoImage: mindscriptLogo,
    logoAlt: "MindScript Tech logo",
    logoClassName: "text-rose-700",
    logoBadgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/12",
  },
  {
    title: "Prompt Engineering Masterclass",
    org: "ChatGPT + Bing (Copilot)",
    period: "Completed",
    details: "Completed an online course focused on crafting effective prompts for AI tools to enhance productivity and problem-solving.",
    certificateUrl: "https://www.udemy.com/certificate/UC-9ba9f505-40e9-4957-a843-83edac39c58f/",
    icon: Award,
    iconClassName: "text-cyan-700",
    iconBadgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/12",
    logoImage: udemyLogo,
    logoAlt: "Udemy logo",
    logoClassName: "text-[#a435f0]",
    logoBadgeClassName: "bg-purple-50 border-purple-200 dark:bg-purple-500/12",
  },
];

export const skillCategories = [
  {
    category: "Backend",
    skills: [
      {
        name: "Java Backend",
        icon: Coffee,
        accentIcon: Server,
        subskills: ["Java", "Spring Boot", "REST APIs", "JPA"],
      },
      {
        name: "Data Layer",
        icon: Database,
        accentIcon: Code2,
        subskills: ["MySQL", "SQL Server", "DynamoDB", "Data Validation"],
      },
    ]
  },
  {
    category: "Frontend",
    skills: [
      {
        name: "Frontend UI",
        icon: Atom,
        accentIcon: Globe,
        subskills: ["React", "Tailwind CSS", "JavaScript", "Responsive Design"],
      },
      {
        name: "Interface Craft",
        icon: AppWindow,
        accentIcon: Sparkles,
        subskills: ["Component Design", "UI States", "Motion Polish"],
      },
    ]
  },
  {
    category: "DevOps & Cloud",
    skills: [
      {
        name: "DevOps",
        icon: GitBranch,
        accentIcon: GitFork,
        subskills: ["Git", "GitHub", "Postman", "Jira", "Docker"],
      },
      {
        name: "Cloud Foundations",
        icon: Cloud,
        accentIcon: Server,
        subskills: ["AWS", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "EC2", "IAM", "Cognito", "Amplify"],
      },
    ]
  },
  {
    category: "Industrial",
    skills: [
      {
        name: "Industrial Systems",
        icon: Factory,
        accentIcon: Cpu,
        subskills: ["PLC", "OPC UA", "Industrial Automation", "Production Systems"],
      },
      {
        name: "Inspection Workflows",
        icon: ClipboardCheck,
        accentIcon: Database,
        subskills: ["Inspection Systems", "Machine-Data Workflows", "SQL Server", "Data Validation"],
      },
    ]
  },
  {
    category: "AI Tools",
    skills: [
      {
        name: "AI-Assisted Development",
        icon: Bot,
        accentIcon: BrainCircuit,
        subskills: ["Cursor", "Codex", "Claude"],
      },
      {
        name: "Local AI Workflows",
        icon: Sparkles,
        accentIcon: Bot,
        subskills: ["Local/Offline LLMs", "Prompt Design", "Research Support"],
      },
    ]
  }
];

export const projects = [
  {
    title: "Industrial Production & Inspection Platform",
    category: "Industrial",
    projectType: "Company",
    featured: true,
    problem: "Factory teams need reliable software to track production data, inspection results, machine communication, and validation workflows without losing context across disconnected systems.",
    solution: "Contributed to an industrial application involving SQL Server workflows, production and inspection data, result/status handling, duplicate-data checks, PLC communication, OPC UA integration, and factory-site requirement gathering.",
    summary: "An industrial software platform supporting production tracking, inspection workflows, machine-data communication, and practical factory operations.",
    tech: ["Windows Forms", "SQL Server", "PLC", "OPC UA", "Industrial Automation"],
    metrics: ["Production data", "Inspection results", "Machine workflows"],
    outcomes: [
      "Supports production and inspection data workflows",
      "Improves validation through result/status handling and duplicate-data checks",
      "Connects software workflows with industrial machine communication needs",
    ],
    preview: "Factory production and inspection workflows",
    demoImage: industrialInspectionDemo,
    demoImageAlt: "Anonymized industrial production and inspection platform dashboard preview",
    github: "https://github.com/ShivamPisal",
    demo: "#",
  },
  {
    title: "Document Q&A Assistant",
    category: "AI",
    projectType: "Company",
    featured: false,
    problem: "Teams need a private way to ask questions across uploaded documents while keeping data inside their own environment.",
    solution: "Built an offline RAG application with a React chat UI and Spring Boot REST backend, using document chunking, embeddings, PostgreSQL with pgvector, Ollama, and local Llama 3.1 8B responses grounded in retrieved source snippets.",
    summary: "An offline RAG assistant that lets users upload documents, ask natural-language questions, and receive grounded answers with source references.",
    tech: ["Spring Boot", "React", "PostgreSQL", "pgvector", "Ollama", "Llama 3.1 8B"],
    metrics: ["Offline document Q&A", "Source-grounded answers", "Private local processing"],
    outcomes: [
      "Supports document upload, chunking, embeddings, and vector retrieval",
      "Generates answers from retrieved document context with source references",
      "Keeps client data inside the local environment",
    ],
    preview: "Private RAG document assistant",
    demoImage: documentQaAssistantDemo,
    demoImageAlt: "Anonymized Document Q&A Assistant RAG dashboard preview",
    github: "https://github.com/ShivamPisal",
    demo: "#",
  },
  {
    title: "Patient Records Portal",
    category: "Web",
    projectType: "Company",
    featured: false,
    problem: "Patients need one secure place to manage health records, documents, vitals, appointments, reminders, and shared family access without jumping across disconnected tools.",
    solution: "Built a patient-focused healthcare management portal with React, TypeScript, and Vite, including protected authentication, role-based admin routes, AWS API integration, document storage workflows, Google Calendar support, push-notification registration, premium feature gating, and an admin dashboard for APKs, customer media stats, and notifications.",
    summary: "A portfolio-version healthcare portal for secure health record management, medical document workflows, vitals tracking, reminders, appointments, and family data sharing.",
    tech: ["React", "TypeScript", "Vite", "AWS Amplify", "Google Calendar", "Push Notifications"],
    metrics: ["Secure health records", "Vitals and trends", "Family sharing"],
    outcomes: [
      "Supports login, registration, password reset, and Google login flows",
      "Handles document upload, preview, share links, delete actions, OCR status, and AI summary display",
      "Includes admin routes for notifications, APK downloads, customers, and media statistics",
    ],
    preview: "Personal health records hub",
    demoImage: personalHealthRecordsDemo,
    demoImageAlt: "Patient records healthcare management portal preview",
    github: "https://github.com/ShivamPisal",
    demo: "#",
  },
  {
    title: "Serverless Feedback Web App",
    category: "Cloud",
    projectType: "Company",
    featured: false,
    problem: "Needed a lightweight and scalable way to collect user feedback without managing traditional backend infrastructure.",
    solution: "Built a feedback collection workflow using React, AWS Lambda, API Gateway, DynamoDB, and S3, with managed serverless services to reduce backend maintenance.",
    summary: "A serverless feedback platform designed for scalable feedback capture, API handling, and database-backed storage.",
    tech: ["AWS Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront"],
    metrics: ["Collect user feedback", "Store data in DynamoDB", "Scalable serverless backend"],
    outcomes: ["Supports low-maintenance backend scaling", "Uses managed AWS services for faster deployment"],
    preview: "Cloud-native feedback collection",
    demoImage: cloudFeedbackDashboardDemo,
    demoImageAlt: "Cloud-native feedback collection dashboard preview",
    github: "https://github.com/ShivamPisal/Serverless-Feedback-Form",
    demo: "https://shivampisal.github.io/Serverless-Feedback-Form/",
  },
  {
    title: "Smart Serve Cafeteria",
    category: "Full Stack",
    projectType: "Personal",
    problem: "Long queues and inefficient manual ordering systems during peak cafeteria hours.",
    solution: "Developed a full-stack web application with user authentication, a digital product catalog, and an automated order cart with online payment processing to streamline the cafeteria experience.",
    summary: "A cafeteria ordering system focused on speed, clear flows, and reducing service friction during rush hours.",
    tech: ["Spring Boot", "MySQL", "HTML/CSS/JS"],
    metrics: ["Digital ordering", "Secure checkout", "Role-based flows"],
    outcomes: ["Reduces manual ordering bottlenecks", "Improves ordering clarity during peak cafeteria hours"],
    preview: "Queue-free ordering experience",
    demoImage: smartServeDemo,
    demoImageAlt: "Smart Serve Cafeteria ordering interface preview",
    github: "https://github.com/ShivamPisal",
    demo: "#",
  },
  {
    title: "React Portfolio Website",
    category: "Web",
    projectType: "Personal",
    problem: "Needed a polished personal website to present projects, skills, experience, and contact details in one clear place.",
    solution: "Built a responsive portfolio website in React with reusable components, smooth section-based navigation, and a clean layout that highlights work, technical skills, and career progress.",
    summary: "A personal portfolio experience designed to showcase development work with a modern React interface.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Responsive Design"],
    metrics: ["Responsive layout", "Project showcase", "Smooth navigation"],
    outcomes: ["Presents skills and projects in a professional format", "Makes it easier for recruiters and clients to review work quickly"],
    preview: "Modern personal portfolio",
    demoImage: portfolioProjectDisplay,
    demoImageAlt: "React Portfolio Website preview",
    github: "https://github.com/ShivamPisal",
    demo: "https://my-new-portfolio-livid-sigma.vercel.app/",
  },
];
