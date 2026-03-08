import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  ChevronRight, 
  Code, 
  Palette, 
  Layers, 
  Award, 
  GraduationCap,
  Briefcase,
  Smartphone,
  Globe,
  Monitor
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  category: string;
  icon: React.ReactNode;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "CampusFee",
    description: "Full-stack web application for student fees payment and management. Led the team in UI development and database integration.",
    tags: ["HTML", "CSS", "JS", "MySQL"],
    category: "Full Stack",
    icon: <Layers className="w-5 h-5" />
  },
  {
    title: "Health Care Plus",
    description: "Healthcare platform UI/UX design focused on accessibility and intuitive navigation through health services.",
    tags: ["UI/UX", "HTML", "CSS", "JS"],
    category: "UX Design",
    icon: <Smartphone className="w-5 h-5" />
  },
  {
    title: "Vogue Landing Page",
    description: "Elegant fashion landing page for a makeup brand, showcasing modern aesthetics and refined typography.",
    tags: ["UI/UX", "Design", "Web"],
    category: "Visual Design",
    icon: <Palette className="w-5 h-5" />
  },
  {
    title: "Rolex Watch Landing Page",
    description: "Luxury brand landing page featuring premium design elements and smooth CSS animations.",
    tags: ["UX Design", "Animation", "JS"],
    category: "Interaction Design",
    icon: <Monitor className="w-5 h-5" />
  },
  {
    title: "Gym Website",
    description: "Modern, responsive gym homepage featuring interactive components and clean visual hierarchy.",
    tags: ["Web Dev", "JS", "Responsive"],
    category: "Web Development",
    icon: <Globe className="w-5 h-5" />
  }
];

const EXPERIENCES: Experience[] = [
  {
    role: "UI/UX Design Intern",
    company: "Techno Hacks Solution",
    period: "Dec 2025 - Jan 2026",
    points: [
      "Designed high-fidelity landing pages and secure login flows in Figma.",
      "Developed low and high-fidelity wireframes to map user journeys.",
      "Applied core UX principles and interactive prototyping for responsive designs."
    ]
  },
  {
    role: "UI/UX Design Intern",
    company: "Code Tech Solution",
    period: "Oct 2025 - Nov 2025",
    points: [
      "Designed interactive UI components aligned with brand guidelines.",
      "Conducted user flow analysis and prototype usability testing.",
      "Improved design clarity by implementing visual hierarchy and consistency."
    ]
  },
  {
    role: "Python Programming Intern",
    company: "Cod Software",
    period: "Dec 2023 - Jan 2025",
    points: [
      "Developed beginner-level Python applications using OOP concepts.",
      "Built interactive web features and automation logic.",
      "Collaborated using GitHub for version control."
    ]
  },
  {
    role: "Internet of Things Intern",
    company: "Kio Tech",
    period: "Dec 2024 - Jan 2025",
    points: [
      "Integrated sensors with Arduino for real-time environmental monitoring.",
      "Implemented cloud data logging using ThingSpeak/Blynk.",
      "Documented system design, workflows, and performance results."
    ]
  }
];

const SKILLS = {
  design: ["Figma", "Canva", "UI/UX Design", "Prototyping", "User Research"],
  tech: ["HTML/CSS", "JavaScript", "MySQL", "Python", "GitHub", "VS Code"]
};

const CERTIFICATIONS = [
  "Walmart — Advanced Software Engineering Job Simulation",
  "Innovation Ambassador — Ministry of Education, India",
  "Oracle — Oracle Cloud Infrastructure (OCI)",
  "Tata — GenAI Powered Data Analytics",
  "Deloitte — Australian Technology Job Simulation"
];

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif italic font-bold tracking-tight"
        >
          Neha<span className="text-emerald-400">.</span>
        </motion.div>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
          {['About', 'Experience', 'Projects', 'Skills'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-emerald-400 transition-colors">
              {item}
            </a>
          ))}
        </div>
        <motion.a 
          href="mailto:2k23it35@kiot.ac.in"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="px-6 py-2 rounded-full border border-white/20 hover:border-emerald-400 hover:text-emerald-400 transition-all text-sm font-medium"
        >
          Let's Talk
        </motion.a>
      </div>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-16">
    <motion.span 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="text-emerald-400 text-xs font-bold uppercase tracking-[0.3em] block mb-4"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-4xl md:text-5xl font-serif italic"
    >
      {title}
    </motion.h2>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-emerald-500/30">
      <Navbar />

      {/* Hero Section */}
      <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-serif italic leading-[0.9] mb-8">
              Aspiring <br />
              <span className="text-emerald-400">UX/UI</span> <br />
              Developer
            </h1>
            <p className="text-lg text-white/60 max-w-md leading-relaxed mb-10">
              Transforming real user needs into intuitive digital and IoT solutions. 
              Based in Salem, pursuing B.Tech at KIOT.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.linkedin.com/in/neha-gopi-sure-kumar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-emerald-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <div className="flex gap-4 items-center px-4">
                <a href="mailto:2k23it35@kiot.ac.in" className="p-3 rounded-full border border-white/10 hover:border-emerald-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="tel:+918760048452" className="p-3 rounded-full border border-white/10 hover:border-emerald-400 transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto"
          >
            <div className="absolute inset-0 border-2 border-emerald-400/30 translate-x-6 translate-y-6 rounded-2xl -z-10" />
            <div className="w-full h-full rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
              <img 
                src="https://ais-dev-7snqfoyioinvtnh2vrc7vx-296585743635.asia-southeast1.run.app/input_file_0.png" 
                alt="Neha" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Professional Journey" subtitle="Experience" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 glass rounded-3xl hover:bg-white/[0.08] transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-emerald-400 transition-colors">{exp.role}</h3>
                    <p className="text-white/40 text-sm font-medium uppercase tracking-wider">{exp.company}</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-400/60 bg-emerald-400/10 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="text-white/60 text-sm flex gap-3 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Crafted Solutions" subtitle="Portfolio" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-8 glass rounded-3xl flex flex-col h-full hover:border-emerald-400/50 transition-all group ${idx === 0 ? 'lg:col-span-2' : ''}`}
              >
                <div className="mb-6 p-4 bg-emerald-400/10 rounded-2xl w-fit group-hover:bg-emerald-400 group-hover:text-black transition-all">
                  {project.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">{project.category}</span>
                    <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <h3 className="text-2xl font-serif italic mb-4">{project.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-6">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-1 bg-white/5 rounded-md text-white/40 uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Education */}
      <section id="skills" className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Skills */}
            <div>
              <SectionHeading title="Tools & Expertise" subtitle="Skills" />
              <div className="space-y-12">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Design Stack
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {SKILLS.design.map(skill => (
                      <span key={skill} className="px-5 py-2 glass rounded-full text-sm font-medium hover:text-emerald-400 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                    <Code className="w-4 h-4" /> Technical Stack
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {SKILLS.tech.map(skill => (
                      <span key={skill} className="px-5 py-2 glass rounded-full text-sm font-medium hover:text-emerald-400 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education & Certs */}
            <div>
              <SectionHeading title="Learning Path" subtitle="Education" />
              <div className="space-y-8">
                <div className="p-6 glass rounded-3xl">
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-emerald-400/10 rounded-xl">
                      <GraduationCap className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold">B.Tech in Information Technology</h4>
                      <p className="text-white/60 text-sm">Knowledge Institute of Technology, Salem</p>
                      <div className="flex justify-between items-center mt-4">
                        <span className="text-xs font-bold text-white/40 uppercase tracking-widest">2023 — 2027</span>
                        <span className="text-xs font-bold text-emerald-400">7.2 GPA</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 glass rounded-3xl">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                    <Award className="w-4 h-4" /> Certifications
                  </h4>
                  <div className="space-y-4">
                    {CERTIFICATIONS.map((cert, idx) => (
                      <div key={idx} className="flex gap-3 items-center text-sm text-white/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div>
              <h2 className="text-4xl font-serif italic mb-4">Let's build something <br /> <span className="text-emerald-400">extraordinary</span> together.</h2>
              <div className="flex gap-6 mt-8">
                <a href="mailto:2k23it35@kiot.ac.in" className="text-white/60 hover:text-emerald-400 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/neha-gopi-sure-kumar" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="tel:+918760048452" className="text-white/60 hover:text-emerald-400 transition-colors">
                  <Phone className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-white/40 mb-2 font-bold uppercase tracking-widest">Based in</p>
              <p className="text-lg font-serif italic">Salem, Tamil Nadu, India</p>
              <p className="text-[10px] text-white/20 mt-12 uppercase tracking-[0.4em]">© 2026 Neha Gopi Sure Kumar</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
