// Display metadata (icons, colours, labels) used by the page sections.
import {
  Accessibility,
  Award,
  BadgeCheck,
  BotMessageSquare,
  Boxes,
  Brain,
  BriefcaseBusiness,
  Cable,
  Cloud,
  CloudCog,
  Component,
  ClipboardCheck,
  Cpu,
  DatabaseZap,
  Factory,
  FileSearch,
  Gauge,
  GitBranchPlus,
  Layers2,
  Layers3,
  MonitorSmartphone,
  PenTool,
  Route,
  ServerCog,
  ShieldCheck,
  ScanSearch,
  TabletSmartphone,
  Waypoints,
  Workflow,
  GraduationCap,
} from "lucide-react";
import {
  SiClaude,
  SiDocker,
  SiGmail,
  SiGithub,
  SiGithubcopilot,
  SiGit,
  SiHibernate,
  SiJira,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { responsiveImage } from "../utils/responsiveImage";
import { projects } from "./portfolioData";

export const projectFilters = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
export { smoothEase } from "../utils/motion";
export const heroTechItems = ["Java", "Spring Boot", "React", "AWS", "AI Tools"];
export const heroSkillTickerItems = [
  "Java",
  "Spring Boot",
  "React",
  "Tailwind CSS",
  "JavaScript",
  "MySQL",
  "Docker",
  "Git",
  "GitHub",
  "AWS",
  "DynamoDB",
  "Codex",
];
export const journeyTabs = [
  { id: "experience", label: "Certification", icon: Award, iconClassName: "text-violet-600" },
  { id: "education", label: "Education", icon: GraduationCap, iconClassName: "text-indigo-600" },
];
export const subskillMeta = {
  Java: {
    icon: BadgeCheck,
    iconClassName: "text-violet-600",
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/15",
  },
  "Spring Boot": {
    icon: SiSpringboot,
    iconClassName: "text-brand-spring",
    badgeClassName: "bg-brand-spring-tint border-brand-spring-line dark:bg-brand-spring/15",
  },
  "REST APIs": {
    icon: Route,
    iconClassName: "text-sky-600",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  "Clean Architecture": {
    icon: Boxes,
    iconClassName: "text-violet-600",
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/10",
  },
  "Hibernate / JPA": {
    icon: SiHibernate,
    iconClassName: "text-brand-hibernate",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  MySQL: {
    icon: SiMysql,
    iconClassName: "text-brand-mysql",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
  },
  "SQL Server": {
    icon: DatabaseZap,
    iconClassName: "text-blue-700",
    badgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/10",
  },
  "Data Validation": {
    icon: ClipboardCheck,
    iconClassName: "text-emerald-700",
    badgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10",
  },
  "Schema Design": {
    icon: DatabaseZap,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  "Query Optimization": {
    icon: Gauge,
    iconClassName: "text-emerald-600",
    badgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10",
  },
  React: {
    icon: SiReact,
    iconClassName: "text-brand-react",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-400/10",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    iconClassName: "text-brand-tailwind",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-400/10",
  },
  JavaScript: {
    icon: SiJavascript,
    iconClassName: "text-slate-700 dark:text-slate-200",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  "Responsive Design": {
    icon: MonitorSmartphone,
    iconClassName: "text-fuchsia-600",
    badgeClassName: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10",
  },
  "Component Design": {
    icon: Component,
    iconClassName: "text-rose-600",
    badgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/10",
  },
  Accessibility: {
    icon: Accessibility,
    iconClassName: "text-lime-600",
    badgeClassName: "bg-lime-50 border-lime-200 dark:bg-lime-500/10",
  },
  "UI States": {
    icon: TabletSmartphone,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  "Motion Polish": {
    icon: Waypoints,
    iconClassName: "text-pink-600",
    badgeClassName: "bg-pink-50 border-pink-200 dark:bg-pink-500/10",
  },
  Docker: {
    icon: SiDocker,
    iconClassName: "text-brand-docker",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  Git: {
    icon: SiGit,
    iconClassName: "text-rose-600",
    badgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/10",
  },
  GitHub: {
    icon: SiGithub,
    iconClassName: "text-slate-900 dark:text-white",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-white/10",
  },
  Jira: {
    icon: SiJira,
    iconClassName: "text-brand-jira",
    badgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/10",
  },
  Branching: {
    icon: GitBranchPlus,
    iconClassName: "text-teal-600",
    badgeClassName: "bg-teal-50 border-teal-200 dark:bg-teal-500/10",
  },
  "Collaboration Workflow": {
    icon: Workflow,
    iconClassName: "text-cyan-700",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
  },
  AWS: {
    icon: CloudCog,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  EC2: {
    icon: ServerCog,
    iconClassName: "text-slate-700 dark:text-slate-200",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  RDS: {
    icon: DatabaseZap,
    iconClassName: "text-blue-600",
    badgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/10",
  },
  DynamoDB: {
    icon: Boxes,
    iconClassName: "text-sky-700",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  "API Gateway": {
    icon: Route,
    iconClassName: "text-purple-600",
    badgeClassName: "bg-purple-50 border-purple-200 dark:bg-purple-500/10",
  },
  S3: {
    icon: Cloud,
    iconClassName: "text-green-600",
    badgeClassName: "bg-green-50 border-green-200 dark:bg-green-500/10",
  },
  "AWS Lambda": {
    icon: CloudCog,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  IAM: {
    icon: ShieldCheck,
    iconClassName: "text-violet-600",
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/10",
  },
  Cognito: {
    icon: ShieldCheck,
    iconClassName: "text-purple-600",
    badgeClassName: "bg-purple-50 border-purple-200 dark:bg-purple-500/10",
  },
  Amplify: {
    icon: CloudCog,
    iconClassName: "text-rose-600",
    badgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/10",
  },
  Postman: {
    icon: Route,
    iconClassName: "text-orange-600",
    badgeClassName: "bg-orange-50 border-orange-200 dark:bg-orange-500/10",
  },
  JPA: {
    icon: SiHibernate,
    iconClassName: "text-brand-hibernate",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  PLC: {
    icon: Cpu,
    iconClassName: "text-amber-700",
    badgeClassName: "bg-amber-50 border-amber-200 dark:bg-amber-500/10",
  },
  "OPC UA": {
    icon: Cable,
    iconClassName: "text-teal-700",
    badgeClassName: "bg-teal-50 border-teal-200 dark:bg-teal-500/10",
  },
  "Industrial Automation": {
    icon: Factory,
    iconClassName: "text-slate-700 dark:text-slate-200",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  "Production Systems": {
    icon: Workflow,
    iconClassName: "text-indigo-700",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  "Inspection Systems": {
    icon: ScanSearch,
    iconClassName: "text-cyan-700",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
  },
  "Machine-Data Workflows": {
    icon: Gauge,
    iconClassName: "text-lime-700",
    badgeClassName: "bg-lime-50 border-lime-200 dark:bg-lime-500/10",
  },
  Cursor: {
    icon: BotMessageSquare,
    iconClassName: "text-slate-700 dark:text-slate-100",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  Codex: {
    icon: BotMessageSquare,
    iconClassName: "text-emerald-700",
    badgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10",
  },
  Copilot: {
    icon: SiGithubcopilot,
    iconClassName: "text-brand-copilot",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  Claude: {
    icon: SiClaude,
    iconClassName: "text-violet-600",
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/10",
  },
  Antigravity: {
    icon: Brain,
    iconClassName: "text-violet-600",
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/10",
  },
  "Prompt Design": {
    icon: PenTool,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  "Research Support": {
    icon: FileSearch,
    iconClassName: "text-cyan-700",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
  },
};
export const heroPillMeta = {
  ...subskillMeta,
  "AI Tools": {
    icon: BotMessageSquare,
    iconClassName: "text-fuchsia-600",
    badgeClassName: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10",
  },
};
export const skillAccentMeta = {
  "Java Backend": {
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/15",
    iconClassName: "text-violet-600",
  },
  "Data Layer": {
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
    iconClassName: "text-cyan-700",
  },
  "Frontend UI": {
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
    iconClassName: "text-brand-tailwind",
  },
  "Interface Craft": {
    badgeClassName: "bg-rose-50 border-rose-200 dark:bg-rose-500/10",
    iconClassName: "text-rose-600",
  },
  DevOps: {
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
    iconClassName: "text-sky-600",
  },
  "Cloud Foundations": {
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
    iconClassName: "text-indigo-600",
  },
  "Industrial Systems": {
    badgeClassName: "bg-amber-50 border-amber-200 dark:bg-amber-500/10",
    iconClassName: "text-amber-700",
  },
  "Inspection Workflows": {
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
    iconClassName: "text-cyan-700",
  },
  "AI-Assisted Development": {
    badgeClassName: "bg-emerald-50 border-emerald-200 dark:bg-emerald-500/10",
    iconClassName: "text-emerald-700",
  },
  "Local AI Workflows": {
    badgeClassName: "bg-violet-50 border-violet-200 dark:bg-violet-500/10",
    iconClassName: "text-violet-600",
  },
};
export const projectFilterMeta = {
  All: { icon: Layers2, iconClassName: "text-accent" },
  Web: { icon: MonitorSmartphone, iconClassName: "text-sky-600" },
  "Full Stack": { icon: Layers3, iconClassName: "text-emerald-600" },
  Backend: { icon: ServerCog, iconClassName: "text-emerald-600" },
  Cloud: { icon: Cloud, iconClassName: "text-violet-600" },
  Industrial: { icon: Factory, iconClassName: "text-amber-700" },
  AI: { icon: Brain, iconClassName: "text-fuchsia-600" },
};
export const projectTypeMeta = {
  Company: {
    icon: BriefcaseBusiness,
    label: "Company Project",
    detailClassName: "border-emerald-300/50 bg-emerald-50 text-emerald-800 shadow-raised-sm shadow-emerald-600/12 dark:border-emerald-300/30 dark:bg-emerald-400/12 dark:text-emerald-200",
  },
  Personal: {
    icon: Component,
    label: "Personal Project",
    detailClassName: "border-sky-300/45 bg-sky-50 text-sky-800 shadow-raised-sm shadow-sky-600/10 dark:border-sky-300/25 dark:bg-sky-400/10 dark:text-sky-200",
  },
};
export const projectTechMeta = {
  ...subskillMeta,
  "AWS Lambda": {
    icon: CloudCog,
    iconClassName: "text-indigo-600",
    badgeClassName: "bg-indigo-50 border-indigo-200 dark:bg-indigo-500/10",
  },
  CloudFront: {
    icon: Cloud,
    iconClassName: "text-sky-600",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  "HTML/CSS/JS": {
    icon: MonitorSmartphone,
    iconClassName: "text-fuchsia-600",
    badgeClassName: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10",
  },
  "HTML/CSS": {
    icon: MonitorSmartphone,
    iconClassName: "text-fuchsia-600",
    badgeClassName: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10",
  },
  JPA: {
    icon: SiHibernate,
    iconClassName: "text-brand-hibernate",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  "REST API": {
    icon: Route,
    iconClassName: "text-sky-600",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    iconClassName: "text-brand-postgres",
    badgeClassName: "bg-sky-50 border-sky-200 dark:bg-sky-500/10",
  },
  pgvector: {
    icon: DatabaseZap,
    iconClassName: "text-cyan-700",
    badgeClassName: "bg-cyan-50 border-cyan-200 dark:bg-cyan-500/10",
  },
  Ollama: {
    icon: BotMessageSquare,
    iconClassName: "text-slate-800 dark:text-slate-100",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-slate-500/10",
  },
  "Llama 3.1 8B": {
    icon: Brain,
    iconClassName: "text-fuchsia-600",
    badgeClassName: "bg-fuchsia-50 border-fuchsia-200 dark:bg-fuchsia-500/10",
  },
};
export const contactItems = [
  {
    href: "mailto:shivampisal.866@gmail.com",
    label: "shivampisal.866@gmail.com",
    icon: SiGmail,
    iconClassName: "text-brand-gmail",
    badgeClassName: "bg-red-50 border-red-200 dark:bg-red-500/10",
  },
  {
    href: "https://github.com/ShivamPisal",
    label: "GitHub",
    icon: SiGithub,
    iconClassName: "text-slate-900 dark:text-white",
    badgeClassName: "bg-slate-100 border-slate-300 dark:bg-white/10",
  },
  {
    href: "https://www.linkedin.com/in/shivam-pisal",
    label: "LinkedIn",
    icon: FaLinkedin,
    iconClassName: "text-brand-linkedin",
    badgeClassName: "bg-blue-50 border-blue-200 dark:bg-blue-500/10",
  },
];

export const heroImage = responsiveImage("profile-photo");
// Served from public/ so the URL stays stable for links shared elsewhere.
export const resumeFile = "/resume.pdf";
