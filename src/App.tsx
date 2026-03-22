import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Menu, 
  X, 
  ExternalLink,
  CheckCircle2,
  Award,
  TrendingUp,
  Users,
  Briefcase,
  Cpu,
  Database,
  Layout,
  MessageSquare,
  MapPin,
  Calendar,
  ChevronRight,
  ChevronDown,
  Phone,
  Send,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for tailwind class merging
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---

const PROJECTS = [
  {
    title: "AI-Powered Enterprise Automation Platform",
    description: "A comprehensive automation suite featuring AI chatbots, multi-agent systems, and OCR for streamlined business processes.",
    tags: ["AI Agents", "OCR", "SQL Agent", "Automation Systems"],
    impact: "Improved efficiency and reduced manual work significantly.",
    icon: <Cpu className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Project Planning & Estimation AI Agent",
    description: "AI-based solution for automating project planning and estimation by defining workflows, timelines, and cost predictions to enhance delivery accuracy.",
    tags: ["AI Agent", "Workflow Automation", "Project Planning", "Estimation", "Predictive Analytics"],
    impact: "Improved planning accuracy, reduced estimation errors, and enhanced project predictability.",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "from-blue-600 to-indigo-600"
  },
  {
    title: "SoftPhone Telecom System",
    description: "Internet-based communication system enabling secure and scalable international connectivity with a focus on reliability and telecom compliance.",
    tags: ["Telecom System", "VoIP", "Network Security", "Scalability", "Compliance"],
    impact: "Enabled secure international communication with improved network stability and scalable architecture.",
    icon: <Phone className="w-6 h-6" />,
    color: "from-indigo-500 to-purple-600"
  },
  {
    title: "CivilDrona AI Chatbot",
    description: "SaaS-based AI assistant specifically designed for civil engineers, trained on MoRTH, IRC, and BIS standards.",
    tags: ["SaaS", "Civil Engineering", "Product Design", "BRD/FRD"],
    impact: "Standardized technical consultation for engineering projects.",
    icon: <MessageSquare className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Smart Weighbridge AI System",
    description: "AI + IoT automation system for weighbridges featuring fraud detection and automatic number plate recognition (ANPR).",
    tags: ["IoT", "Computer Vision", "Automation", "Fraud Detection"],
    impact: "Enhanced operational security and accuracy in logistics.",
    icon: <Database className="w-6 h-6" />,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "LOG1 Dashboard (Consultadd)",
    description: "Internal analytics dashboard integrating data from multiple systems for unified reporting and insights.",
    tags: ["Analytics", "Data Integration", "Dashboard", "Reporting"],
    impact: "Improved reporting efficiency by 25%.",
    icon: <Layout className="w-6 h-6" />,
    color: "from-orange-500 to-red-500"
  }
];

const SKILLS_RADAR = [
  { subject: 'Agile / Scrum', subjectFull: 'Agile / Scrum', A: 95, fullMark: 100 },
  { subject: 'Stakeholder Mgmt', subjectFull: 'Stakeholder Management', A: 90, fullMark: 100 },
  { subject: 'Project Planning', subjectFull: 'Project Planning', A: 92, fullMark: 100 },
  { subject: 'Risk Management', subjectFull: 'Risk Management', A: 88, fullMark: 100 },
  { subject: 'Business Analysis', subjectFull: 'Business Analysis', A: 90, fullMark: 100 },
  { subject: 'AI Strategy', subjectFull: 'AI Strategy', A: 85, fullMark: 100 },
];

const COMPETENCIES = [
  { title: "Project Planning & Execution", description: "Defining project scope, timelines, and milestones while ensuring alignment with business objectives." },
  { title: "Stakeholder Management", description: "Maintaining transparent communication and managing expectations across all project levels." },
  { title: "Risk & Issue Management", description: "Identifying, analyzing, and mitigating project risks proactively to ensure smooth delivery." },
  { title: "Resource Allocation", description: "Optimizing the distribution of team members and assets to maximize project efficiency." },
  { title: "Budget Planning & Control", description: "Managing project finances, tracking expenditures, and ensuring cost-effective delivery." },
  { title: "Agile / Scrum Delivery", description: "Leading sprint cycles, stand-ups, and retrospectives to drive iterative product development." },
  { title: "Sprint Planning & Tracking", description: "Organizing backlogs and monitoring progress to ensure timely completion of sprint goals." },
  { title: "Change Management", description: "Facilitating smooth transitions and organizational adaptations during project implementations." },
  { title: "KPI & Performance Tracking", description: "Defining and monitoring metrics to measure project success and team performance." },
  { title: "Cross-functional Leadership", description: "Guiding diverse teams across departments to achieve unified project outcomes." },
];

const ACHIEVEMENTS = [
  { 
    label: "Reporting Efficiency Improvement", 
    value: 25, 
    suffix: "%", 
    icon: <TrendingUp />,
    description: "Achieved by designing and implementing a centralized dashboard (LOG1) that automated data aggregation and reduced manual reporting effort."
  },
  { 
    label: "Project Workflow Improvement", 
    value: 30, 
    suffix: "%", 
    icon: <CheckCircle2 />,
    description: "Delivered through AI-based Project Planning & Estimation Agents that streamlined workflows and improved execution tracking."
  },
  { 
    label: "Network Performance Improvement", 
    value: 40, 
    suffix: "%", 
    icon: <Award />,
    description: "Contributed to system optimization and monitoring in SoftPhone project ensuring stable and scalable communication."
  },
  { 
    label: "Years Experience", 
    value: 3, 
    suffix: "+", 
    icon: <Users />,
    description: "Managing end-to-end project lifecycle across AI, analytics, and enterprise systems."
  },
];

const TOOLS_DATA = [
  { name: "JIRA", usage: "Used for sprint planning, backlog management, and tracking project progress across cross-functional teams." },
  { name: "Confluence", usage: "Utilized for creating BRDs, FRDs, and maintaining project documentation for stakeholder alignment." },
  { name: "Figma", usage: "Used for reviewing UI/UX designs, wireframing, and collaborating with design teams on product prototypes." },
  { name: "SQL", usage: "Leveraged for data extraction, analysis, and generating insights to support data-driven decision making." },
  { name: "Excel", usage: "Used for budget tracking, resource planning, and complex data modeling for project estimations." },
  { name: "Slack", usage: "Primary communication tool for real-time team collaboration and project updates." },
  { name: "Microsoft Teams", usage: "Used for stakeholder meetings, cross-departmental coordination, and document sharing." },
  { name: "Notion", usage: "Used for documentation, project tracking, and maintaining centralized knowledge bases for project workflows and requirements." },
  { name: "Google AI Studio", usage: "Utilized for experimenting with AI models, designing AI workflows, and prototyping intelligent automation solutions." },
  { name: "Gemini AI Build", usage: "Used for developing AI-based prototypes, integrating automation logic, and building intelligent agents for business processes." },
  { name: "KPI Monitoring", usage: "Tracked project performance metrics, delivery timelines, and team productivity to ensure alignment with business goals." },
  { name: "Data Visualization", usage: "Created dashboards and visual reports to analyze project data, identify bottlenecks, and support decision-making." },
  { name: "Performance Metrics", usage: "Defined and evaluated key success metrics to measure project outcomes, efficiency improvements, and overall impact." }
];

const EXPERIENCE = [
  {
    company: "Nway Technologies Pvt. Ltd.",
    role: "Project Manager",
    location: "Indore, India",
    duration: "Mar 2025 – Present",
    highlights: [
      "Led AI-driven automation initiatives improving operational efficiency by 20%",
      "Managed end-to-end project lifecycle including planning, execution, and Agile delivery across cross-functional teams",
      "Designed AI-based Project Planning & Estimation Agents improving project workflows by 30%",
      "Conducted global market feasibility for UAE & Maldives expansion"
    ],
    impactTags: [
      { label: "AI Innovation", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
      { label: "Efficiency +20%", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
      { label: "Workflow Optimization +30%", color: "bg-purple-500/10 text-purple-600 border-purple-500/20" }
    ],
    details: [
      "Spearheaded AI-driven automation systems including chatbots, OCR, admin panels, and workflow automation",
      "Managed requirements, scope definition, sprint planning, and Agile ceremonies using JIRA and Microsoft Teams",
      "Conducted international research for localization, compliance, and operational readiness",
      "Developed BRD, FRD, workflows, and prototypes using Figma, Google AI Studio, and AI Build"
    ]
  },
  {
    company: "Consultadd Inc.",
    role: "Assistant Project Manager",
    location: "Pune, India",
    duration: "Jul 2023 – Feb 2025",
    highlights: [
      "Led development of LOG1 dashboard improving reporting efficiency by 25%",
      "Defined project roadmaps, milestones, and execution workflows ensuring on-time delivery",
      "Designed KPI tracking systems improving operational efficiency by 15%",
      "Contributed to SoftPhone telecom platform for secure international communication"
    ],
    impactTags: [
      { label: "Reporting +25%", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
      { label: "Process Optimization", color: "bg-purple-500/10 text-purple-600 border-purple-500/20" },
      { label: "System Scalability", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" }
    ],
    details: [
      "Built analytics dashboard integrating HR, CRM, and operational data",
      "Managed cross-functional teams and stakeholder communication",
      "Monitored KPIs and improved performance tracking",
      "Worked on telecom system ensuring compliance, security, and scalability"
    ]
  }
];

// --- Components ---

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold font-display mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: "80px" }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1 bg-blue-500 mx-auto mt-4 rounded-full"
    />
  </div>
);

const ProjectCard = ({ project, index }: { project: typeof PROJECTS[0], index: number, key?: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover="hover"
    variants={{
      hover: { y: -10 }
    }}
    className="glass rounded-2xl overflow-hidden flex flex-col h-full group"
  >
    <div className={cn("h-2 w-full bg-linear-to-r", project.color)} />
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex items-center gap-4 mb-4">
        <motion.div 
          variants={{
            hover: { scale: 1.1, rotate: 5, transition: { type: 'spring', stiffness: 300 } }
          }}
          className={cn("p-3 rounded-xl bg-linear-to-br text-white shadow-lg", project.color)}
        >
          {project.icon}
        </motion.div>
        <h3 className="text-xl font-bold font-display group-hover:text-blue-500 transition-colors">
          {project.title}
        </h3>
      </div>
      <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map(tag => (
          <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs font-semibold text-blue-500 flex items-center gap-2">
          <TrendingUp className="w-3 h-3" />
          {project.impact}
        </p>
      </div>
    </div>
  </motion.div>
);

const ProjectLeadershipAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-slate-100/50 dark:bg-white/5 rounded-3xl overflow-hidden min-h-[400px]">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-blue-500/10 rounded-full"
            initial={{ 
              width: Math.random() * 100 + 50, 
              height: Math.random() * 100 + 50,
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: 0.1
            }}
            animate={{ 
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="relative"
        >
          <div className="w-48 h-48 rounded-full border-2 border-dashed border-blue-500/30 animate-spin-slow" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-blue-500/20"
            >
              <Cpu className="w-12 h-12 text-blue-500" />
            </motion.div>
          </div>
          
          {/* Orbiting Elements */}
          {[
            { icon: <TrendingUp className="w-5 h-5" />, delay: 0 },
            { icon: <Users className="w-5 h-5" />, delay: 1.5 },
            { icon: <CheckCircle2 className="w-5 h-5" />, delay: 3 },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="absolute p-3 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: 1,
                rotate: [0, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ 
                top: '50%', 
                left: '50%',
                marginTop: '-20px',
                marginLeft: '-20px',
                transformOrigin: `${80 + i * 20}px center` 
              }}
            >
              <div style={{ transform: `rotate(-${i * 120}deg)` }}>
                {React.cloneElement(item.icon as React.ReactElement, { className: "text-blue-500" })}
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <div className="text-sm font-bold uppercase tracking-[0.3em] text-blue-500 mb-2">AI Integration</div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Automating complex workflows with precision</div>
        </motion.div>
      </div>
    </div>
  );
};

const CompetencyCard = ({ item, index }: { item: typeof COMPETENCIES[0], index: number, key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ scale: 1.02, y: -5 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "p-6 rounded-2xl glass border border-transparent hover:border-blue-500/30 transition-all cursor-pointer group h-full flex flex-col justify-center",
          isOpen ? "bg-blue-50 dark:bg-blue-900/10 border-blue-500/50" : ""
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {item.title}
          </div>
          <ChevronRight className={cn("w-4 h-4 text-slate-400 transition-transform", isOpen ? "rotate-90 text-blue-500" : "")} />
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4">
                {item.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
const ExperienceCard = ({ exp, index }: { exp: typeof EXPERIENCE[0], index: number, key?: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass rounded-3xl p-8 relative overflow-hidden group border border-transparent hover:border-blue-500/30 transition-all duration-300"
    >
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Briefcase className="w-24 h-24" />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
              {exp.company}
            </h3>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5 text-blue-500">
                <Briefcase className="w-4 h-4" /> {exp.role}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> {exp.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {exp.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500">Key Highlights</h4>
          <ul className="space-y-3">
            {exp.highlights.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {exp.impactTags.map((tag, i) => (
            <span 
              key={i} 
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold border transition-all",
                tag.color
              )}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors group/btn"
        >
          {isExpanded ? "Hide Details" : "View Detailed Responsibilities"}
          <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isExpanded ? "rotate-180" : "")} />
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-800">
                <ul className="space-y-4">
                  {exp.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                      <ChevronRight className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Counter = ({ value, suffix, label, icon, description }: typeof ACHIEVEMENTS[0] & { key?: any }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.div 
      onViewportEnter={() => {
        if (!hasAnimated) {
          let start = 0;
          const end = value;
          const duration = 2000;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          setHasAnimated(true);
        }
      }}
      className="flex flex-col items-center p-6 glass rounded-2xl h-full group"
    >
      <div className="text-blue-500 mb-3 group-hover:scale-110 transition-transform duration-300">
        {React.cloneElement(icon as React.ReactElement, { className: "w-8 h-8" })}
      </div>
      <div className="text-3xl md:text-4xl font-bold font-display mb-1">
        {count}{suffix}
      </div>
      <div className="text-sm text-slate-800 dark:text-slate-100 font-bold text-center mb-2">
        {label}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed">
        {description}
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-slate-100 transition-colors duration-500">
      
      {/* Navbar */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <span className="text-xl font-bold font-display tracking-tight">
              Kartik <span className="text-blue-500">Mourya</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={cn(
                  "text-sm font-medium transition-all relative py-1",
                  activeSection === item.toLowerCase() ? "text-blue-500" : "text-slate-600 dark:text-slate-400 hover:text-blue-500"
                )}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
                  />
                )}
              </a>
            ))}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a 
              href="#contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-500/20"
            >
              Discuss a Project
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass mt-4 rounded-2xl overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      "text-lg font-medium transition-colors",
                      activeSection === item.toLowerCase() ? "text-blue-500" : "text-slate-800 dark:text-white"
                    )}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-blue-500 text-xs font-bold uppercase tracking-widest"
          >
            Available for new opportunities
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight"
          >
            Kartik <span className="text-blue-500">Mourya</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-4 font-medium"
          >
            Project Manager | Enterprise Systems & AI Automation
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 mb-10 leading-relaxed text-lg"
          >
            Delivering High-Impact Project Innovations & AI-Driven Automation Solutions Across Enterprise Systems
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25">
              Explore My Work ↓
            </a>
            <a 
              href="https://drive.google.com/uc?export=download&id=1h6AclKfcxzyzB6ab-vKjFb3P301L5Tlv"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 btn-secondary"
            >
              <FileText className="w-4 h-4" /> Download Resume
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="About Me" 
            subtitle="Bridging the gap between technical complexity and business value."
          />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ProjectLeadershipAnimation />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold font-display">
                Project Leadership, Planning & <span className="text-blue-500">AI-Driven Innovation</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                With around 3 years of hands-on experience in Project Management and Business Analysis, I specialize in delivering large-scale digital solutions and AI-driven automation projects. My expertise lies in managing complete project lifecycles—from project planning, scope definition, and budget alignment to execution and delivery.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I have strong experience in project planning, resource allocation, stakeholder management, risk mitigation, sprint execution, and delivery tracking, ensuring projects are completed within timelines and business expectations.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I focus on driving innovation through AI automation, intelligent agents, and process optimization, while maintaining strong governance, quality standards, and cross-functional team collaboration.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "Project Planning & Execution",
                  "Stakeholder Management",
                  "Risk & Issue Management",
                  "Resource Allocation",
                  "Budget Planning & Control",
                  "Agile / Scrum Delivery"
                ].map(skill => (
                  <div key={skill} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-6 bg-slate-100/50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((item, i) => (
              <Counter key={i} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Experience & Project Leadership" 
            subtitle="Highlighting project ownership, leadership, and measurable impact in AI-driven initiatives."
          />
          
          <div className="space-y-8">
            {EXPERIENCE.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How I Manage Projects Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="How I Manage Projects" 
            subtitle="A systematic approach to delivering high-impact business platforms."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Project Initiation", desc: "Define scope, objectives, and success criteria aligned with business goals." },
              { step: "2", title: "Planning & Roadmap", desc: "Create timelines, milestones, resource plans, and risk strategies." },
              { step: "3", title: "Execution (Agile Approach)", desc: "Manage sprints, track progress via JIRA, and ensure team alignment." },
              { step: "4", title: "Monitoring & Control", desc: "Track KPIs, budget, and timelines while proactively resolving risks and blockers." },
              { step: "5", title: "Stakeholder Communication", desc: "Maintain transparency through regular updates, demos, and reporting." },
              { step: "6", title: "Delivery & Optimization", desc: "Ensure quality delivery with UAT, feedback loops, and continuous improvements." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-2xl relative overflow-hidden group"
              >
                <div className="absolute -top-4 -right-4 text-8xl font-bold text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold font-display mb-4 relative z-10">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 relative z-10 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Featured Projects" 
            subtitle="A showcase of AI-powered innovations and enterprise-grade solutions."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-100/50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Expertise & Skills" 
            subtitle="Quantifying my project management and technical capabilities."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-[60%_40%] lg:grid-cols-2 gap-8 items-stretch">
            {/* Radar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-10 rounded-3xl flex flex-col h-full"
            >
              <h3 className="text-xl font-bold font-display mb-8 text-center">Core Competencies</h3>
              <div className="flex-1 flex items-center justify-center min-h-[450px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart 
                    cx="50%" 
                    cy="50%" 
                    outerRadius="65%" 
                    data={SKILLS_RADAR}
                    margin={{ top: 20, right: 60, bottom: 20, left: 60 }}
                  >
                    <PolarGrid stroke={isDark ? "#333" : "#cbd5e1"} />
                    <PolarAngleAxis 
                      dataKey="subject" 
                      tick={{ 
                        fill: isDark ? "#e2e8f0" : "#1e293b", 
                        fontSize: 11,
                        fontWeight: 500
                      }} 
                    />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="glass p-3 rounded-xl border border-blue-500/20 shadow-xl backdrop-blur-md">
                              <p className="text-sm font-bold text-blue-500">{payload[0].payload.subjectFull}</p>
                              <p className="text-xs text-slate-600 dark:text-slate-400">
                                Proficiency: <span className="font-bold text-slate-900 dark:text-white">{payload[0].value}%</span>
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Radar
                      name="Kartik"
                      dataKey="A"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.5}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Competencies Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-10 rounded-3xl flex flex-col h-full"
            >
              <h3 className="text-2xl font-bold font-display mb-10 text-center">Project Manager Competencies</h3>
              <div className="flex-1 flex flex-col justify-center gap-6">
                {COMPETENCIES.map((item, i) => (
                  <CompetencyCard key={i} item={item} index={i} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Tools & Technologies" subtitle="Leveraging industry-standard tools to drive business outcomes and project success." />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-6">
            {TOOLS_DATA.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 10px 30px -10px rgba(59, 130, 246, 0.3)",
                }}
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center gap-3 group cursor-default relative overflow-hidden h-40 transition-all duration-300 border border-transparent hover:border-blue-500/30"
              >
                {/* Default Content */}
                <div className="flex flex-col items-center justify-center gap-3 transition-all duration-500 group-hover:opacity-0 group-hover:scale-90 group-hover:-translate-y-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                    <span className="text-lg font-bold text-blue-500">{tool.name[0]}</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 group-hover:text-blue-500 transition-colors text-center">
                    {tool.name}
                  </span>
                </div>

                {/* Hover Content (Overlay) */}
                <div className="absolute inset-0 p-4 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 bg-linear-to-b from-transparent to-blue-500/5">
                  <div className="text-[10px] md:text-xs text-slate-700 dark:text-slate-300 text-center leading-relaxed">
                    <span className="block font-bold text-blue-500 mb-1 uppercase tracking-tighter text-[9px]">How I used it</span>
                    {tool.usage}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-slate-100/50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Get In Touch" 
            subtitle="Let's discuss how I can help drive your next project to success."
          />
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold font-display">Contact Information</h3>
              <p className="text-slate-600 dark:text-slate-400">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              
              <div className="space-y-4">
                <a href="mailto:kartikxmourya@gmail.com" className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-blue-500/5 transition-all group">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Email</div>
                    <div className="font-medium">kartikxmourya@gmail.com</div>
                  </div>
                </a>
                
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-blue-500/5 transition-all group">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">LinkedIn</div>
                    <div className="font-medium">linkedin.com/in/kartikmourya</div>
                  </div>
                </a>

                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-blue-500/5 transition-all group">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">GitHub</div>
                    <div className="font-medium">github.com/kartikmourya</div>
                  </div>
                </a>
              </div>

              <div className="pt-6">
                <a 
                  href="https://drive.google.com/uc?export=download&id=1h6AclKfcxzyzB6ab-vKjFb3P301L5Tlv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 btn-secondary"
                >
                  <FileText className="w-5 h-5" /> Download Full Portfolio (PDF)
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 outline-hidden transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">Email</label>
                    <input 
                      type="email" 
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 outline-hidden transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 outline-hidden transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25">
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold font-display tracking-tight">
              Kartik <span className="text-blue-500">Mourya</span>
            </span>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            © 2026 Kartik Mourya. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-slate-500 hover:text-blue-500 transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
