import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Mohammed Al-Farsi',
      role: 'Business Executive',
      text: 'Saad helped me find the perfect luxury property for my family. His knowledge of the market and attention to detail made the entire process seamless. Highly recommended.',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Entrepreneur',
      text: 'Purchased my dream car through Saad. The level of service and professionalism was outstanding. Every detail was handled with care, and the entire experience exceeded my expectations.',
      rating: 5,
    },
    {
      name: 'Ahmed Hassan',
      role: 'Investment Consultant',
      text: 'Working with Saad on multiple real estate investments has been a pleasure. His market insights and negotiation skills have resulted in excellent returns. A true professional.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Client Testimonials
          </h2>
          <div className="w-24 h-px bg-deep-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-zinc-950 border border-warm-gold/20 p-8 hover:border-deep-gold/40 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-deep-gold text-deep-gold" />
                ))}
              </div>
              <p className="text-warm-gold/70 font-light leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-warm-gold/20 pt-4">
                <p className="text-white font-normal">{testimonial.name}</p>
                <p className="text-warm-gold/60 text-sm font-light">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
