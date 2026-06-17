import { motion } from 'motion/react';
import { Search, Brain, Zap, MessageSquare } from 'lucide-react';
import SectionReveal from './animations/SectionReveal';
import StaggerContainer from './animations/StaggerContainer';
import AnimatedElement from './animations/AnimatedElement';

const solutions = [
  { title: "Knowledge Intelligence", icon: Search, items: ["AI Search", "Document Intelligence", "Knowledge Base"] },
  { title: "Conversational Interfaces", icon: MessageSquare, items: ["AI Chat", "Voice AI", "Virtual Assistant"] },
  { title: "Decision Intelligence", icon: Brain, items: ["AI Analytics", "AI Summaries", "Business Insights"] },
  { title: "Process Automation", icon: Zap, items: ["AI Workflow Automation", "Smart Scheduling", "AI Approval Systems"] },
];

export default function AISolutions() {
  return (
    <section id="ai-solutions" className="py-24 bg-bg-alt border-y border-border">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Solutions</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">AI Capabilities</h2>
      </SectionReveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((s, i) => (
            <AnimatedElement key={i}>
              <div className="bg-bg-card p-8 rounded-2xl border border-border hover:border-gold transition-all shadow-lg hover:shadow-gold/10 group">
                <s.icon className="h-12 w-12 text-gold mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-xl font-semibold text-white mb-4">{s.title}</h3>
                <ul className="space-y-2 text-slate-400">
                  {s.items.map((item, j) => <li key={j} className="flex items-center gap-2"><span>•</span> {item}</li>)}
                </ul>
              </div>
            </AnimatedElement>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
