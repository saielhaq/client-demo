import { MapPin, Gauge, Calendar, BedDouble, Bath, Maximize } from 'lucide-react';

export default function Listings() {
  const cars = [
    {
      image: 'https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Porsche 911 Turbo S',
      price: '$245,000',
      specs: [
        { icon: Gauge, value: '640 HP' },
        { icon: Calendar, value: '2023' },
      ],
    },
    {
      image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Mercedes-Benz S-Class',
      price: '$135,000',
      specs: [
        { icon: Gauge, value: '496 HP' },
        { icon: Calendar, value: '2024' },
      ],
    },
    {
      image: 'https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Range Rover Autobiography',
      price: '$165,000',
      specs: [
        { icon: Gauge, value: '518 HP' },
        { icon: Calendar, value: '2024' },
      ],
    },
  ];

  const properties = [
    {
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Modern Waterfront Villa',
      price: '$4,500,000',
      specs: [
        { icon: BedDouble, value: '5 Beds' },
        { icon: Bath, value: '6 Baths' },
        { icon: Maximize, value: '6,500 sq ft' },
      ],
      location: 'Palm Jumeirah',
    },
    {
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Luxury Penthouse',
      price: '$2,850,000',
      specs: [
        { icon: BedDouble, value: '4 Beds' },
        { icon: Bath, value: '5 Baths' },
        { icon: Maximize, value: '4,200 sq ft' },
      ],
      location: 'Downtown',
    },
    {
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Contemporary Estate',
      price: '$6,200,000',
      specs: [
        { icon: BedDouble, value: '6 Beds' },
        { icon: Bath, value: '7 Baths' },
        { icon: Maximize, value: '8,900 sq ft' },
      ],
      location: 'Emirates Hills',
    },
  ];

  return (
    <section id="listings" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Featured Listings
          </h2>
          <div className="w-24 h-px bg-deep-gold mx-auto" />
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-light text-deep-gold mb-8 uppercase tracking-wider">Premium Automobiles</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, index) => (
              <div
                key={index}
                className="bg-black border border-warm-gold/20 overflow-hidden hover:border-deep-gold/40 transition-colors group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-normal text-white mb-2">{car.name}</h4>
                  <p className="text-2xl text-deep-gold font-light mb-4">{car.price}</p>
                  <div className="flex gap-4 text-sm">
                    {car.specs.map((spec, idx) => {
                      const Icon = spec.icon;
                      return (
                        <div key={idx} className="flex items-center gap-2 text-warm-gold/70">
                          <Icon size={16} />
                          <span className="font-light">{spec.value}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-light text-deep-gold mb-8 uppercase tracking-wider">Luxury Real Estate</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, index) => (
              <div
                key={index}
                className="bg-black border border-warm-gold/20 overflow-hidden hover:border-deep-gold/40 transition-colors group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-normal text-white mb-1">{property.name}</h4>
                  <div className="flex items-center gap-2 text-warm-gold/60 text-sm mb-3">
                    <MapPin size={14} />
                    <span className="font-light">{property.location}</span>
                  </div>
                  <p className="text-2xl text-deep-gold font-light mb-4">{property.price}</p>
                  <div className="flex gap-4 text-sm">
                    {property.specs.map((spec, idx) => {
                      const Icon = spec.icon;
                      return (
                        <div key={idx} className="flex items-center gap-1.5 text-warm-gold/70">
                          <Icon size={14} />
                          <span className="font-light">{spec.value}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
