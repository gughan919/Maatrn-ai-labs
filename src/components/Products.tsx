const products = [
  { name: "Maatrm Sirus", desc: "AI Data Analyst: Dashboards, insights, natural language database queries." },
  { name: "Maatrm Luna", desc: "AI Document Assistant: OCR, summarization, comparison, and extraction." },
  { name: "Maatrm Flow", desc: "AI Workflow Automation Platform: End-to-end process orchestration." },
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Products</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Our Solutions</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <div key={i} className="bg-bg-card p-8 rounded-2xl border border-border hover:border-gold transition-all hover:scale-[1.02]">
              <h3 className="font-heading text-2xl font-bold text-gold mb-4">{p.name}</h3>
              <p className="text-slate-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
