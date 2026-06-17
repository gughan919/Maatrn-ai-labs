import { motion } from 'motion/react';
import SectionReveal from './animations/SectionReveal';
import StaggerContainer from './animations/StaggerContainer';
import AnimatedElement from './animations/AnimatedElement';

const projects = [
  { title: "Invoice Billing System", category: "AI & Finance", desc: "AI-powered invoice generation and billing platform.", tech: ["React", "Python", "GPT-4"] },
  { title: "Complete Management System", category: "ERP", desc: "Business ERP with CRM, HR, Inventory and Finance.", tech: ["Next.js", "PostgreSQL"] },
  { title: "AI Customer Support Platform", category: "SaaS", desc: "AI chatbot with live support integration.", tech: ["Node.js", "React"] },
  { title: "Manufacturing Dashboard", category: "Analytics", desc: "Production analytics and KPI monitoring.", tech: ["React", "D3.js"] },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 bg-bg-base">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Projects</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Featured Work</h2>
      </SectionReveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <AnimatedElement key={i}>
              <div className="bg-bg-card rounded-2xl border border-border overflow-hidden hover:border-gold transition-all">
                <div className="h-48 bg-bg-alt flex items-center justify-center text-slate-700">Image Placeholder</div>
                <div className="p-8">
                  <span className="text-gold text-sm font-semibold uppercase tracking-wider">{p.category}</span>
                  <h3 className="font-heading text-2xl font-bold text-white mt-2 mb-4">{p.title}</h3>
                  <p className="text-slate-400 mb-6">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tech.map(t => <span key={t} className="bg-bg-base px-3 py-1 rounded-full text-xs text-slate-300 border border-border">{t}</span>)}
                  </div>
                  <button className="text-gold hover:text-white font-medium">View Case Study →</button>
                </div>
              </div>
            </AnimatedElement>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
