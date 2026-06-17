export default function About() {
  return (
    <section id="about" className="py-24 bg-bg-alt border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4">About Us</div>
            <h2 className="font-heading text-4xl font-bold text-white tracking-tighter mb-6">Innovating for a Smarter Future</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Maatrm AI Labs is an AI innovation company dedicated to helping businesses transform their operations. We leverage advanced AI technologies to automate complex tasks, significantly reduce manual workloads, and empower leaders to make data-driven decisions with confidence and speed.
            </p>
          </div>
          <div className="bg-bg-card p-8 rounded-2xl border border-border">
            <h3 className="font-heading text-2xl font-semibold text-white mb-4">Our Mission</h3>
            <p className="text-slate-400">To democratize access to cutting-edge AI solutions, enabling enterprises of all sizes to integrate intelligent automation into their core workflows seamlessly, fostering growth and efficiency.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
