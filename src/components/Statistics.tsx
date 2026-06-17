import { motion } from 'motion/react';

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Industries Served" },
  { value: "99.9%", label: "System Availability" },
  { value: "95%", label: "Client Satisfaction" },
];

export default function Statistics() {
  return (
    <section className="py-24 bg-gradient-to-r from-bg-alt to-bg-base border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-center border-r border-border last:border-none"
            >
              <div className="text-5xl font-bold text-gold mb-2">{s.value}</div>
              <div className="text-slate-400 font-heading tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
