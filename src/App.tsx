import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import AISolutions from './components/AISolutions';
import FeaturedProjects from './components/FeaturedProjects';
import DevelopmentProcess from './components/DevelopmentProcess';
import WhyChooseUs from './components/WhyChooseUs';
import Industries from './components/Industries';
import Statistics from './components/Statistics';
import Contact from './components/Contact';
import Footer from './components/EnhancedFooter';

export default function App() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <AISolutions />
        <FeaturedProjects />
        <DevelopmentProcess />
        <WhyChooseUs />
        <Industries />
        <Statistics />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
