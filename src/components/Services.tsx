import { Car, Home } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Car,
      title: 'Premium Automobiles',
      description: 'Curated selection of luxury and high-performance vehicles. From exotic supercars to refined executive sedans, each vehicle is inspected, authenticated, and presented with complete transparency.',
      features: ['Exotic & Luxury Brands', 'Full Vehicle History', 'Financing Available', 'Trade-In Services'],
    },
    {
      icon: Home,
      title: 'Luxury Real Estate',
      description: 'Exclusive access to the finest properties in prime locations. Whether you are buying, selling, or investing, receive expert guidance through every step of your real estate journey.',
      features: ['Residential & Commercial', 'Investment Opportunities', 'Market Analysis', 'Negotiation Expertise'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Services
          </h2>
          <div className="w-24 h-px bg-deep-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-zinc-950 border border-warm-gold/20 p-8 hover:border-deep-gold/40 transition-colors"
              >
                <div className="w-16 h-16 mb-6 bg-gradient-to-br from-deep-gold/20 to-transparent flex items-center justify-center">
                  <Icon className="text-deep-gold" size={36} />
                </div>
                <h3 className="text-2xl font-normal text-white mb-4">{service.title}</h3>
                <p className="text-warm-gold/70 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-warm-gold/60 font-light text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-deep-gold mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
