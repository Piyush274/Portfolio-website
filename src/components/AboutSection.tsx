import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  Award, 
  Code2, 
  CheckCircle2, 
  MapPin, 
  Building2, 
  FileText, 
  Sparkles,
  ArrowRight,
  ExternalLink,
  Download,
  Eye
} from 'lucide-react';
import { useCvModal } from '../context/CvModalContext';

interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  title: string;
  company: string;
  badge: string;
  period: string;
  locationDetails: {
    address: string;
    note?: string;
  };
  summary: string;
  contributions: string[];
  technologies: string[];
  icon: React.ReactNode;
}

const AboutSection = () => {
  const { openCv } = useCvModal();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education'>('all');

  const timelineItems: TimelineItem[] = [
    {
      id: 'real-brave-audio',
      type: 'experience',
      title: 'Full Stack Web Developer',
      company: 'Real Brave Audio',
      badge: 'Internship • Production Architecture',
      period: 'December 2025 – January 2026',
      locationDetails: {
        address: 'New Jersey Studio (Oakland): 350 Ramapo Valley Rd, Suite 10, Oakland, NJ 07436',
        note: 'Remote'
      },
      summary: 'Architected and integrated enterprise payment infrastructure, role-based security, and real-time interactive video learning for an established music education institution with physical studios in New York & New Jersey.',
      contributions: [
        'Designed and integrated Authorize.Net payment architecture with automated webhook event listeners supporting subscriptions, refunds, and prorated billing, reducing manual operations by 60%.',
        'Implemented a 4-tier Role-Based Access Control (RBAC) system (Admin, Teacher, Student, Parent) using Express.js middleware and Object-Oriented principles, securing 25+ relational MongoDB models and REST endpoints.',
        'Integrated Zoom Video SDK with server-side JWT authentication (HMAC-SHA256) for secure, scalable virtual classroom sessions.',
        'Leveraged Claude Code and Cursor throughout the development workflow for feature scaffolding, debugging, and code reviews, accelerating delivery across 3–5 merged feature branches.',
        'Streamlined CI/CD pipelines using Docker and GitHub Actions, achieving 99.9% application uptime and reducing bug resolution time by 30%.'
      ],
      technologies: [
        'Authorize.Net',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Zoom Video SDK',
        'JWT (HMAC-SHA256)',
        'Docker',
        'GitHub Actions',
        'Claude Code',
        'Cursor'
      ],
      icon: <Briefcase size={20} />
    },
    {
      id: 'wefund',
      type: 'experience',
      title: 'Frontend Developer Intern',
      company: 'Wefund',
      badge: 'Internship • FinTech & Analytics',
      period: 'June 2025 – July 2025',
      locationDetails: {
        address: 'WEGROUP VENTURES FZCO (Headquartered and registered in the United Arab Emirates - UAE)',
        note: 'Remote'
      },
      summary: 'Engineered high-performance user interfaces and real-time financial tracking dashboards for a premier prop-trading and funded evaluation firm registered in the United Arab Emirates.',
      contributions: [
        'Converted Figma designs into responsive React and TypeScript interfaces using Figma MCP and AI-assisted tooling, accelerating UI development by 40% while maintaining pixel-perfect accuracy.',
        'Built a real-time trading evaluation dashboard with live equity and balance tracking, Recharts visualizations, and a challenge management system featuring trade execution logs and progress history.',
        'Collaborated with backend developers on REST API contracts, implementing JWT authentication with persistent sessions and TanStack React Query v5 for optimistic updates and background data sync.'
      ],
      technologies: [
        'React.js',
        'TypeScript',
        'TanStack Query v5',
        'Recharts',
        'Figma MCP',
        'REST APIs',
        'JWT Auth',
        'Tailwind CSS'
      ],
      icon: <Briefcase size={20} />
    },
    {
      id: 'nit-hamirpur',
      type: 'education',
      title: 'B.Tech in Electronics and Communication Engineering',
      company: 'NIT Hamirpur (National Institute of Technology)',
      badge: 'Undergraduate Degree',
      period: '2023 – 2027 (Final Year Student)',
      locationDetails: {
        address: 'Hamirpur, Himachal Pradesh, India'
      },
      summary: 'Final-year student focusing on software engineering, distributed systems, multi-agent AI architectures, and intelligent business automations.',
      contributions: [
        'Rigorous foundational coursework in Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, and Computer Networks.',
        'Solved 500+ DSA problems across LeetCode (Contest Rating: 1821, Top 8.78% globally), GeeksforGeeks, and Codeforces using Java and C++.',
        'Built UrgentBlood (GenAI-powered blood donation emergency network) during Electrothon 8.0, finishing among the Top 8 finalist teams.'
      ],
      technologies: [
        'Data Structures & Algorithms',
        'OOP',
        'DBMS',
        'Operating Systems',
        'System Design',
        'C++',
        'Java',
        'Python'
      ],
      icon: <GraduationCap size={20} />
    },
    {
      id: 'city-montessori',
      type: 'education',
      title: 'Higher Secondary & Secondary Education',
      company: 'City Montessori School (CMS)',
      badge: 'High School',
      period: '2010 – 2022',
      locationDetails: {
        address: 'Lucknow, Uttar Pradesh, India'
      },
      summary: 'Completed secondary and higher secondary schooling with strong foundations in mathematics, physical sciences, and analytical problem-solving.',
      contributions: [
        'Excellence in advanced mathematics, analytical reasoning, and computer fundamentals.',
        'Developed early passion for software programming, algorithmic thinking, and building practical utility projects.'
      ],
      technologies: [
        'Mathematics',
        'Physics',
        'Computer Science',
        'Problem Solving'
      ],
      icon: <GraduationCap size={20} />
    }
  ];

  const filteredItems = timelineItems.filter(item => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  const highlights = [
    {
      icon: <Award className="w-5 h-5 text-[#222222]" />,
      title: 'Top 8.78% LeetCode',
      subtitle: 'Contest Rating 1821 | 500+ Solved'
    },
    {
      icon: <Code2 className="w-5 h-5 text-[#222222]" />,
      title: 'Multi-Agent RAG',
      subtitle: 'LangGraph, FastAPI & pgvector'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[#222222]" />,
      title: 'Electrothon 8.0 Finalist',
      subtitle: 'Top 8 Teams (UrgentBlood GenAI)'
    },
    {
      icon: <Briefcase className="w-5 h-5 text-[#222222]" />,
      title: 'Industry Experience',
      subtitle: 'Real Brave Audio & Wefund'
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-3.5 py-1.5 bg-[#F8F8F8] border border-[#222222]/10 rounded-full text-xs font-semibold text-[#222222] mb-4">
            <Sparkles size={14} className="mr-1.5" />
            Background & Work Experience
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-4">About Me</h2>
          <p className="text-lg text-[#7B7B7B] max-w-2xl mx-auto">
            My professional engineering internships, academic background, and key project contributions
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#F8F8F8] p-5 rounded-xl border border-[#222222]/10 text-center hover:shadow-md transition-shadow"
            >
              <div className="flex justify-center mb-2.5">{item.icon}</div>
              <h4 className="text-sm font-bold text-[#222222]">{item.title}</h4>
              <p className="text-xs text-[#7B7B7B] mt-1">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 bg-[#F8F8F8] rounded-xl border border-[#222222]/10 space-x-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'all'
                  ? 'bg-[#222222] text-white shadow-sm'
                  : 'text-[#7B7B7B] hover:text-[#222222]'
              }`}
            >
              All Journey ({timelineItems.length})
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center ${
                activeTab === 'experience'
                  ? 'bg-[#222222] text-white shadow-sm'
                  : 'text-[#7B7B7B] hover:text-[#222222]'
              }`}
            >
              <Briefcase size={14} className="mr-1.5" />
              Internships & Experience (2)
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center ${
                activeTab === 'education'
                  ? 'bg-[#222222] text-white shadow-sm'
                  : 'text-[#7B7B7B] hover:text-[#222222]'
              }`}
            >
              <GraduationCap size={14} className="mr-1.5" />
              Education (2)
            </button>
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#222222]/20 transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot Indicator */}
                <div className="absolute left-6 md:left-1/2 w-5 h-5 bg-[#222222] border-4 border-white rounded-full shadow-md transform -translate-x-1/2 top-6 z-10"></div>
                
                {/* Content Card Container */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-10' : 'md:pl-10'} w-full`}>
                  <motion.div
                    className="bg-[#FAFAFA] p-6 sm:p-7 rounded-2xl border border-[#222222]/10 hover:border-[#222222]/30 shadow-sm hover:shadow-lg transition-all duration-300"
                    whileHover={{ y: -4 }}
                  >
                    {/* Header Row: Type Badge + Period */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 pb-3 border-b border-[#222222]/10">
                      <div className="flex items-center space-x-2">
                        <span className="p-1.5 bg-[#222222] text-white rounded-md flex-shrink-0">
                          {item.icon}
                        </span>
                        <span className="inline-block px-2.5 py-0.5 bg-white border border-[#222222]/15 text-[#222222] text-xs font-semibold rounded-full shadow-xs">
                          {item.badge}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-xs font-medium text-[#7B7B7B] bg-white px-2.5 py-1 rounded-md border border-[#222222]/10">
                        <Calendar size={13} className="mr-1.5 text-[#222222]" />
                        {item.period}
                      </div>
                    </div>

                    {/* Role / Degree Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-[#222222] mb-1 tracking-tight">
                      {item.title}
                    </h3>

                    {/* Company / Institution Name */}
                    <div className="flex items-center text-[#222222] font-semibold text-base mb-3">
                      <Building2 size={16} className="mr-1.5 text-[#7B7B7B]" />
                      <span>{item.company}</span>
                    </div>

                    {/* Location / Studio / Headquarters Details */}
                    <div className="flex items-start text-xs sm:text-sm text-[#444444] bg-white p-3 rounded-xl border border-[#222222]/10 mb-4 shadow-2xs">
                      <MapPin size={16} className="mr-2 text-[#222222] flex-shrink-0 mt-0.5" />
                      <div className="leading-snug">
                        <span>{item.locationDetails.address}</span>
                        {item.locationDetails.note && (
                          <span className="ml-2 inline-block px-2 py-0.5 bg-[#222222]/10 text-[#222222] rounded-sm text-[11px] font-semibold">
                            {item.locationDetails.note}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Brief Summary */}
                    <p className="text-[#666666] text-sm leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    {/* Contributions / Impact Section */}
                    <div className="mb-5 pt-3 border-t border-[#222222]/10">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#222222] mb-3 flex items-center">
                        <CheckCircle2 size={14} className="mr-1.5 text-[#222222]" />
                        Key Contributions & Achievements:
                      </h4>
                      <ul className="space-y-2.5">
                        {item.contributions.map((point, pointIdx) => (
                          <li key={pointIdx} className="text-xs sm:text-sm text-[#444444] flex items-start leading-relaxed">
                            <span className="w-1.5 h-1.5 bg-[#222222] rounded-full mr-2.5 mt-2 flex-shrink-0"></span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="pt-3 border-t border-[#222222]/10">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7B7B7B] mb-2">
                        Technologies & Skills:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech, techIdx) => (
                          <span
                            key={techIdx}
                            className="px-2.5 py-1 bg-white text-[#222222] text-xs font-medium rounded-md border border-[#222222]/10 hover:border-[#222222] transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Callout & Resume Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-[#222222] via-[#2d2d2d] to-[#1f1f1f] text-white rounded-2xl p-8 sm:p-10 shadow-xl"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div className="max-w-2xl">
              <span className="inline-flex items-center px-3 py-1 bg-white/10 text-white rounded-full text-xs font-semibold mb-3 border border-white/20">
                <Sparkles size={12} className="mr-1.5 text-amber-300" />
                Verified Professional Profile
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                Interested in my full background and credentials?
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                View my complete resume directly on this website or download a copy for detailed metrics, system architectures, and production achievements.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <motion.button
                onClick={openCv}
                className="flex items-center px-5 py-3 bg-white text-[#222222] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-md text-sm cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Eye size={16} className="mr-2 text-[#222222]" />
                View CV Online
              </motion.button>
              <motion.a
                href="/Piyush_Sangam_NITH_Resume.pdf"
                download="Piyush_Sangam_Resume.pdf"
                className="flex items-center px-5 py-3 bg-white/10 border border-white/40 text-white font-semibold rounded-xl hover:bg-white hover:text-[#222222] transition-colors shadow-md text-sm cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={16} className="mr-2" />
                Download CV
              </motion.a>
              <motion.button
                onClick={scrollToContact}
                className="flex items-center px-5 py-3 border border-white/20 text-gray-300 font-semibold rounded-xl hover:bg-white/10 hover:text-white transition-colors text-sm cursor-pointer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
                <ArrowRight size={16} className="ml-2" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
