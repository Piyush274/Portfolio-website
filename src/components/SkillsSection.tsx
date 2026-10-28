
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bot, Layout, Server, Database, Cloud, Cpu } from 'lucide-react';

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'AI & Intelligent Automations',
      icon: <Bot className="w-5 h-5 text-[#222222]" />,
      skills: [
        'LangChain',
        'LangGraph',
        'Multi-Agent RAG',
        'pgvector Cosine Search',
        'n8n Workflows',
        'Claude Code & MCP',
        'Cursor AI Tooling',
        'Gemini & OpenAI APIs'
      ]
    },
    {
      title: 'Frontend Development',
      icon: <Layout className="w-5 h-5 text-[#222222]" />,
      skills: [
        'React.js',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Redux Toolkit',
        'Zustand',
        'TanStack React Query',
        'Shadcn UI'
      ]
    },
    {
      title: 'Backend & Microservices',
      icon: <Server className="w-5 h-5 text-[#222222]" />,
      skills: [
        'Node.js',
        'Express.js',
        'FastAPI (Python)',
        'Django / DRF',
        'RESTful APIs',
        'JWT Auth & RBAC',
        'SSE Token Streaming',
        'Webhook Listeners'
      ]
    },
    {
      title: 'Databases & Vector Stores',
      icon: <Database className="w-5 h-5 text-[#222222]" />,
      skills: [
        'PostgreSQL',
        'pgvector',
        'MongoDB',
        'Redis (Caching/Tokens)',
        'MySQL',
        'Supabase',
        'Prisma ORM',
        'NeonDB'
      ]
    },
    {
      title: 'Cloud, DevOps & Tools',
      icon: <Cloud className="w-5 h-5 text-[#222222]" />,
      skills: [
        'Docker & Compose',
        'AWS (EC2, S3)',
        'GitHub Actions (CI/CD)',
        'Git & GitHub',
        'Postman / Swagger',
        'Vercel & Render',
        'Authorize.Net & Stripe',
        'Zoom Video SDK'
      ]
    },
    {
      title: 'Languages & Core CS',
      icon: <Cpu className="w-5 h-5 text-[#222222]" />,
      skills: [
        'Java',
        'Python',
        'C++',
        'JavaScript & TypeScript',
        'SQL',
        'DSA (500+ Solved)',
        'OOP Architecture',
        'DBMS & OS Concepts'
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-4">Technical Skills</h2>
          <p className="text-lg text-[#7B7B7B] max-w-2xl mx-auto">
            My technical expertise across AI agents, full-stack systems, automation pipelines, and core engineering
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-white p-7 rounded-xl shadow-sm hover:shadow-md border border-[#222222]/5 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[#222222]/10">
                <div className="p-2.5 bg-[#F8F8F8] rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-[#222222]">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="bg-[#F8F8F8] px-3 py-1.5 rounded-md text-[#222222] font-medium text-xs hover:bg-[#222222] hover:text-white transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
