import { responsiveImage } from "../utils/responsiveImage";

const smartServeDemo = responsiveImage("smart-serve");
const portfolioProjectDisplay = responsiveImage("portfolio-homepage");
const industrialInspectionDemo = responsiveImage("industrial-inspection");
const documentQaAssistantDemo = responsiveImage("document-qa");
const personalHealthRecordsDemo = responsiveImage("health-records");
const cloudFeedbackDashboardDemo = responsiveImage("cloud-feedback");

// Order matches the page: work first, because that's what visitors come for.
export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "Education" },
  { id: "resume", label: "Résumé" },
  { id: "contact", label: "Contact" },
];

export const workExperience = [
  {
    title: "Software Engineer",
    org: "CloudTrim Technologies",
    period: "Mar 2026 - Present",
    details:
      "Building full-stack and industrial software features across Java, Spring Boot, React, SQL, production and inspection workflows, PLC/OPC UA integrations, and AI-assisted development with tools like Cursor, Codex, and Claude.",
  },
  {
    title: "Software Developer Intern",
    org: "CloudTrim Technologies",
    period: "Sep 2025 - Feb 2026",
    details:
      "Completed a six-month internship contributing to Java, React, SQL, and AWS work, including REST APIs, frontend components, database interactions, bug fixing, and a serverless feedback platform.",
  },
];

export const educationTimeline = [
  {
    title: "B.Tech in Computer Science & Engineering",
    org: "Sharad Institute of Technology College of Engineering, Yadrav (Ichalkaranji)",
    period: "Dec 2021 - Jun 2025",
    details: "Focusing on core software engineering principles and full-stack development.",
  },
  {
    title: "Higher Secondary Education",
    org: "Modern Education Society, Vita",
    period: "June 2020 - Mar 2021",
    details: "Completed with a focus on science and foundational mathematics.",
  },
];

export const experienceTimeline = [
  {
    title: "AWS Certified Developer Associate",
    org: "Amazon Web Services",
    period: "Ongoing",
    details: "Currently preparing for an AWS developer-focused certification covering serverless systems, cloud services, and deployment workflows.",
  },
  {
    title: "Scaler Forward Deployed Engineer (FDE) Masterclass",
    org: "Scaler",
    period: "Aug 2026",
    details: "Completed Masterclass / Certificate focused on forward deployed engineering concepts and practical software delivery.",
    certificateUrl: "https://moonshot.scaler.com/s/sl/z_xW84RWlP",
  },
  {
    title: "Full Stack Development Course",
    org: "MindScript Tech, Pune",
    period: "Dec 2024 - Aug 2025",
    details: "Industry-focused training covering rigorous backend (Java, Spring Boot, MySQL) and frontend (HTML, CSS, JavaScript, React) development.",
    certificateUrl: "https://drive.google.com/file/d/1FOoWTVCP5nS6nN-YmyGMDRlrFpN9-V_f/view?usp=drivesdk",
  },
  {
    title: "Prompt Engineering Masterclass",
    org: "ChatGPT + Bing (Copilot)",
    period: "Completed",
    details: "Completed an online course focused on crafting effective prompts for AI tools to enhance productivity and problem-solving.",
    certificateUrl: "https://www.udemy.com/certificate/UC-9ba9f505-40e9-4957-a843-83edac39c58f/",
  },
];

export const skillCategories = [
  {
    category: "Backend",
    skills: [
      {
        name: "Java Backend",
        subskills: ["Java", "Spring Boot", "REST APIs", "JPA"],
      },
      {
        name: "Data Layer",
        subskills: ["MySQL", "SQL Server", "DynamoDB", "Data Validation"],
      },
    ]
  },
  {
    category: "Frontend",
    skills: [
      {
        name: "Frontend UI",
        subskills: ["React", "Tailwind CSS", "JavaScript", "Responsive Design"],
      },
      {
        name: "Interface Craft",
        subskills: ["Component Design", "UI States", "Motion Polish"],
      },
    ]
  },
  {
    category: "DevOps & Cloud",
    skills: [
      {
        name: "DevOps",
        subskills: ["Git", "GitHub", "Postman", "Jira", "Docker"],
      },
      {
        name: "Cloud Foundations",
        subskills: ["AWS", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "EC2", "IAM", "Cognito", "Amplify"],
      },
    ]
  },
  {
    category: "Industrial",
    skills: [
      {
        name: "Industrial Systems",
        subskills: ["PLC", "OPC UA", "Industrial Automation", "Production Systems"],
      },
      {
        name: "Inspection Workflows",
        subskills: ["Inspection Systems", "Machine-Data Workflows", "SQL Server", "Data Validation"],
      },
    ]
  },
  {
    category: "AI Tools",
    skills: [
      {
        name: "AI-Assisted Development",
        subskills: ["Cursor", "Codex", "Claude"],
      },
      {
        name: "Local AI Workflows",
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
    demo: "https://shivampisal.vercel.app/",
  },
];
