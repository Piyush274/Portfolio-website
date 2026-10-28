
import React from 'react';
import { Bot, Workflow, Globe, Server } from 'lucide-react';
import { motion } from 'framer-motion';

const ServicesSection = () => {
  const services = [
    {
      icon: <Bot size={36} />,
      title: 'AI & Agentic Systems',
      description: 'Designing production multi-agent systems and custom RAG architectures using LangGraph, FastAPI, and vector embeddings for high-precision, hallucination-free reasoning.',
      features: ['Multi-Agent LangGraph Workflows', 'Hybrid RAG (pgvector + FTS)', 'Real-Time SSE Streaming', 'Gemini & Claude API Integrations']
    },
    {
      icon: <Workflow size={36} />,
      title: 'AI Business Automations',
      description: 'Streamlining business workflows with intelligent process automation, automated lead pipelines, webhook listeners, document extraction, and CRM synchronization.',
      features: ['n8n & Webhook Pipelines', 'Automated PDF/Doc Extraction', 'Lead Capture & CRM Sync', 'Smart Customer Support Agents']
    },
    {
      icon: <Globe size={36} />,
      title: 'Full-Stack SaaS Development',
      description: 'Building modern, high-conversion SaaS platforms with responsive React/Next.js interfaces, state management, and end-to-end payment integrations.',
      features: ['Next.js & TypeScript Apps', 'Stripe & Authorize.Net Billing', '4-Tier RBAC & JWT Security', 'Trading & Analytics Dashboards']
    },
    {
      icon: <Server size={36} />,
      title: 'Backend & Cloud Architecture',
      description: 'Engineering scalable microservices and high-throughput APIs backed by sub-100ms Redis caching, robust SQL/NoSQL databases, and automated DevOps.',
      features: ['FastAPI & Express Microservices', 'Redis Caching & Rate Limiting', 'PostgreSQL, MongoDB & Supabase', 'Docker & GitHub Actions CI/CD']
    }
  ];

  return (
    <section id="services" className="py-20 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-4">Services & Solutions</h2>
          <p className="text-lg text-[#7B7B7B] max-w-2xl mx-auto">
            End-to-end engineering services: from autonomous AI agents and workflow automations to full-stack web platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-7 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col justify-between border border-[#222222]/5"
            >
              <div>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#222222] text-white rounded-xl mb-6 shadow-sm">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-[#222222] mb-3">{service.title}</h3>
                <p className="text-[#7B7B7B] text-sm mb-6 leading-relaxed">{service.description}</p>
              </div>
              
              <ul className="space-y-2.5 pt-4 border-t border-[#222222]/10 text-left">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-[#222222] text-xs font-medium flex items-center">
                    <span className="w-1.5 h-1.5 bg-[#222222] rounded-full mr-2.5 flex-shrink-0"></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
