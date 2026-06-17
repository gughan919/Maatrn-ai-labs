import { Bot, MessageSquare, Cog, FileText, BarChart3, BrainCircuit } from 'lucide-react';
import SectionReveal from './animations/SectionReveal';
import StaggerContainer from './animations/StaggerContainer';
import AnimatedElement from './animations/AnimatedElement';

const services = [
  { title: "AI Agents", icon: Bot, desc: "Autonomous agents to handle complex multi-step tasks." },
  { title: "AI Chatbots", icon: MessageSquare, desc: "Intelligent conversational interfaces for customer support." },
  { title: "Workflow Automation", icon: Cog, desc: "Seamless integration of AI into your daily business processes." },
  { title: "Document AI", icon: FileText, desc: "Smart extraction, OCR, and summarization of heavy documentation." },
  { title: "Data Analytics", icon: BarChart3, desc: "Actionable insights from your raw business data." },
  { title: "Custom AI Software", icon: BrainCircuit, desc: "Bespoke AI solutions tailored to your unique challenges." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-bg-base">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Services</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Our Expertise</h2>
      </SectionReveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <AnimatedElement key={i}>
              <div className="bg-bg-card p-8 rounded-2xl border border-border hover:border-gold transition-all hover:scale-[1.02] group">
                <s.icon className="h-10 w-10 text-gold mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-xl font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-slate-400">{s.desc}</p>
              </div>
            </AnimatedElement>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
