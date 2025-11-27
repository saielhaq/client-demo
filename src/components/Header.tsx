import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-deep-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-deep-gold to-warm-gold flex items-center justify-center">
              <span className="text-black text-xl font-bold tracking-wider">
                TZ
              </span>
            </div>
            <span className="text-white text-xl font-light tracking-wide">
              SAAD
            </span>
            <span className="ml-3 px-2 py-1 rounded text-xs font-semibold bg-gradient-to-r from-warm-gold to-deep-gold text-black shadow-sm uppercase">
              Demo Website
            </span>
          </div>

          <nav className="hidden md:flex space-x-8">
            {['About', 'Services', 'Listings', 'Testimonials', 'Contact'].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-warm-gold hover:text-deep-gold transition-colors text-sm font-light tracking-wider uppercase"
                >

                  {item}
                </button>
              )
            )}
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-warm-gold"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-deep-gold/20">
          <nav className="flex flex-col space-y-4 px-4 py-6">
            {['About', 'Services', 'Listings', 'Testimonials', 'Contact'].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-warm-gold hover:text-deep-gold transition-colors text-sm font-light tracking-wider uppercase text-left"
                >
                  {item}
                </button>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
