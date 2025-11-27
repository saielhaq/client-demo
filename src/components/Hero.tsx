import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
              Elevate Your
              <span className="block text-deep-gold font-normal">Lifestyle</span>
            </h1>
            <p className="text-warm-gold/80 text-lg md:text-xl font-light max-w-lg leading-relaxed">
              Premium automobiles and luxury properties curated for the discerning client.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-deep-gold text-black font-normal tracking-wide hover:bg-warm-gold transition-colors"
              >
                VIEW LISTINGS
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 border border-warm-gold text-warm-gold font-light tracking-wide hover:bg-warm-gold/10 transition-colors"
              >
                GET IN TOUCH
              </button>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-deep-gold/20 to-transparent" />
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Saad"
                className="w-full h-full object-cover shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-warm-gold animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
