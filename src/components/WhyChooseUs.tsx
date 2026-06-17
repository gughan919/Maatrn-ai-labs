const features = [
  "Secure AI systems",
  "Custom business solutions",
  "Fast deployment",
  "Scalable architecture",
  "User-friendly dashboards"
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Advantages</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Why Choose Maatrm AI Labs?</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-bg-card p-8 rounded-xl border border-border text-slate-200 hover:border-gold transition-all">
              {f}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
