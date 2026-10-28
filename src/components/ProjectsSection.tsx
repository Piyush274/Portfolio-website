
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'Real Brave Audio',
      badge: 'Production EdTech & Music Platform',
      description:
        'Engineered Authorize.Net payment architecture with automated webhook listeners for subscriptions, refunds, and prorated billing. Implemented 4-tier RBAC system securing 25+ MongoDB models and integrated Zoom Video SDK with HMAC-SHA256 JWT authentication for secure virtual classrooms.',
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'Authorize.Net', 'Zoom Video SDK', 'Docker', 'CI/CD'],
      liveUrl: 'https://realbraveaudio.com/',
      githubUrl: 'https://github.com/Piyush274',
      featured: true,
    },
    {
      title: 'AI Knowledge Assistant',
      badge: 'Multi-Agent RAG Platform',
      description:
        'Full-stack multi-agent RAG platform utilizing LangGraph state machines across 4 specialized agents (Router, Retriever, Generator, Citation Critic), achieving 95%+ factual grounding. Features hybrid vector search with pgvector cosine similarity and native FTS with real-time SSE streaming.',
      techStack: ['React.js', 'FastAPI', 'LangChain', 'LangGraph', 'PostgreSQL (pgvector)', 'Google Gemini API'],
      liveUrl: 'https://ai-knowledge-assistant-sooty.vercel.app',
      githubUrl: 'https://github.com/Piyush274/AI-Knowledge-Assistant',
      featured: true,
    },
    {
      title: 'Career Forge AI',
      badge: 'Distributed Agentic Platform',
      description:
        'Distributed microservices architecture orchestrated via Express API Gateway with reverse-proxy routing and JWT auth guards. Features an adaptive AI Mock Interviewer using LangGraph StateGraphs, plus an ATS Resume Analyzer with PDF extraction, structured JSON evaluation schemas, and sub-100ms Redis caching.',
      techStack: ['Node.js', 'Express', 'LangGraph', 'React.js', 'Redux Toolkit', 'MongoDB', 'Redis', 'Docker'],
      liveUrl: 'https://career-forge-ai-eight.vercel.app/',
      githubUrl: 'https://github.com/Piyush274/CareerForge-AI',
      featured: true,
    },
    {
      title: 'Wefund',
      badge: 'Prop-Trading Evaluation Platform',
      description:
        'High-performance prop-trading challenge evaluation platform. Converted Figma designs into responsive React/TypeScript interfaces using Figma MCP, featuring real-time equity and balance tracking, Recharts financial visualizations, and TanStack React Query v5.',
      techStack: ['React.js', 'TypeScript', 'TanStack Query v5', 'Recharts', 'Tailwind CSS', 'REST APIs'],
      liveUrl: 'https://wefund-bice.vercel.app/',
      githubUrl: 'https://github.com/Piyush274',
      featured: false,
    },
    {
      title: 'BlogVerse',
      badge: 'Full-Stack SaaS Platform',
      description:
        'A full-stack SaaS blogging platform enabling creators to write, manage, and monetize blog content. Integrated with Stripe for multi-tier subscription plans, markdown editor, NeonDB, and Clerk for secure authentication.',
      techStack: ['Next.js', 'Stripe', 'NeonDB', 'Clerk', 'Tailwind CSS'],
      liveUrl: 'https://blogverse-nu.vercel.app',
      githubUrl: 'https://github.com/Piyush274/BlogVerse',
      featured: false,
    },
    {
      title: 'UrgentBlood',
      badge: 'GenAI Emergency (Top 8 Finalist)',
      description:
        'GenAI-powered emergency blood donation platform built during Electrothon 8.0, finishing in the Top 8 teams globally. Connects donors with recipients based on blood type and geospatial proximity with automated real-time SMS alerts.',
      techStack: ['Next.js', 'MongoDB', 'Google Maps API', 'Twilio', 'GenAI'],
      liveUrl: 'https://github.com/Piyush274/urgentBlood',
      githubUrl: 'https://github.com/Piyush274/urgentBlood',
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-4">Featured Projects</h2>
          <p className="text-lg text-[#7B7B7B] max-w-2xl mx-auto">
            Production-grade multi-agent RAG platforms, distributed AI microservices, and full-stack web applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-[#F8F8F8] rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col border border-[#222222]/5"
            >
              {/* Project Card Header Banner */}
              <div className="h-44 bg-gradient-to-br from-[#222222] via-[#2d2d2d] to-[#444444] p-6 flex flex-col justify-between relative overflow-hidden">
                <div className="flex justify-between items-start z-10">
                  <span className="inline-flex items-center px-2.5 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                    {project.featured && <Sparkles size={12} className="mr-1 text-amber-300" />}
                    {project.badge}
                  </span>
                </div>
                <div className="z-10">
                  <h3 className="text-white text-xl font-bold tracking-tight">{project.title}</h3>
                </div>
                {/* Subtle background glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none" />
              </div>
              
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[#7B7B7B] mb-5 text-sm leading-relaxed">{project.description}</p>
                  
                  {/* Tech Stack */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2.5 py-1 bg-white text-[#222222] text-xs font-medium rounded-md border border-[#222222]/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4 border-t border-[#222222]/10">
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-3.5 py-2 bg-[#222222] text-white rounded-lg hover:bg-[#7B7B7B] transition-colors duration-300 text-sm font-medium"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={14} className="mr-1.5" />
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-3.5 py-2 border border-[#222222] text-[#222222] rounded-lg hover:bg-[#222222] hover:text-white transition-colors duration-300 text-sm font-medium"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={14} className="mr-1.5" />
                    Source Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
