import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Listings from './components/Listings';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-montserrat bg-black">
      <Header />
      <Hero />
      <About />
      <Services />
      <Listings />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
