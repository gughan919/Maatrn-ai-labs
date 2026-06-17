import { motion } from 'motion/react';
import SectionReveal from './animations/SectionReveal';
import StaggerContainer from './animations/StaggerContainer';
import AnimatedElement from './animations/AnimatedElement';

const steps = [
  { title: "Discover", desc: "Business Analysis, Requirement Gathering, Research" },
  { title: "Architect", desc: "UI/UX Design, AI Planning, System Design" },
  { title: "Develop", desc: "Coding, AI Integration, Testing" },
  { title: "Deploy & Improve", desc: "Deployment, Monitoring, Continuous Improvement" },
];

export default function DevelopmentProcess() {
  return (
    <section id="process" className="py-24 bg-bg-alt">
      <SectionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Process</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Our Development Process</h2>
      </SectionReveal>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <AnimatedElement key={i}>
              <div className="relative text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gold-soft to-gold flex items-center justify-center text-black font-bold text-xl mx-auto mb-6">
                  {i + 1}
                </div>
                <h3 className="font-heading text-xl font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-slate-400 text-sm">{s.desc}</p>
              </div>
            </AnimatedElement>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
