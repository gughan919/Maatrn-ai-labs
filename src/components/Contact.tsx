export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-base">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-gold font-bold tracking-widest uppercase text-sm mb-4 text-center">Contact</div>
        <h2 className="font-heading text-4xl font-bold text-white text-center mb-16 tracking-tighter">Let’s Build Your AI Future</h2>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input type="text" placeholder="Name" className="w-full bg-bg-card text-white rounded-lg p-4 border border-border focus:border-gold outline-none" />
            <input type="email" placeholder="Email" className="w-full bg-bg-card text-white rounded-lg p-4 border border-border focus:border-gold outline-none" />
          </div>
          <input type="text" placeholder="Company" className="w-full bg-bg-card text-white rounded-lg p-4 border border-border focus:border-gold outline-none" />
          <textarea placeholder="Message" rows={4} className="w-full bg-bg-card text-white rounded-lg p-4 border border-border focus:border-gold outline-none"></textarea>
          <button type="submit" className="w-full bg-gradient-to-r from-gold-soft to-gold text-black p-4 rounded-lg font-bold hover:scale-[1.01] transition-all">Send Message</button>
        </form>
      </div>
    </section>
  );
}
