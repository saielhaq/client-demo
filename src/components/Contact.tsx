import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'cars',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Get in Touch
          </h2>
          <div className="w-24 h-px bg-deep-gold mx-auto mb-4" />
          <p className="text-warm-gold/70 font-light">
            Let's discuss your next luxury acquisition
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-warm-gold font-light mb-2 text-sm uppercase tracking-wider"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-warm-gold/20 text-white px-4 py-3 focus:border-deep-gold focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-warm-gold font-light mb-2 text-sm uppercase tracking-wider"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-warm-gold/20 text-white px-4 py-3 focus:border-deep-gold focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-warm-gold font-light mb-2 text-sm uppercase tracking-wider"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black border border-warm-gold/20 text-white px-4 py-3 focus:border-deep-gold focus:outline-none transition-colors font-light"
                />
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-warm-gold font-light mb-2 text-sm uppercase tracking-wider"
                >
                  I'm interested in
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full bg-black border border-warm-gold/20 text-white px-4 py-3 focus:border-deep-gold focus:outline-none transition-colors font-light"
                >
                  <option value="cars">Premium Automobiles</option>
                  <option value="realestate">Luxury Real Estate</option>
                  <option value="both">Both</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-warm-gold font-light mb-2 text-sm uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full bg-black border border-warm-gold/20 text-white px-4 py-3 focus:border-deep-gold focus:outline-none transition-colors font-light resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-deep-gold text-black py-3 font-normal tracking-wider uppercase hover:bg-warm-gold transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-light text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-deep-gold/20 to-transparent flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-deep-gold" />
                  </div>
                  <div>
                    <p className="text-warm-gold/60 text-sm font-light uppercase tracking-wider mb-1">
                      Phone
                    </p>
                    <p className="text-white font-light">+971 50 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-deep-gold/20 to-transparent flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-deep-gold" />
                  </div>
                  <div>
                    <p className="text-warm-gold/60 text-sm font-light uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <p className="text-white font-light">saad@luxury.ae</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-deep-gold/20 to-transparent flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-deep-gold" />
                  </div>
                  <div>
                    <p className="text-warm-gold/60 text-sm font-light uppercase tracking-wider mb-1">
                      Location
                    </p>
                    <p className="text-white font-light">
                      Dubai, United Arab Emirates
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-warm-gold/20 pt-8">
              <a
                href="https://wa.me/212660094060"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-green-600 text-white py-4 font-normal tracking-wider uppercase hover:bg-green-700 transition-colors"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>

            <div className="bg-black border border-warm-gold/20 p-6">
              <h4 className="text-warm-gold font-light mb-3 uppercase tracking-wider">
                Business Hours
              </h4>
              <div className="space-y-2 text-white/70 font-light text-sm">
                <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                <p>Saturday: 10:00 AM - 6:00 PM</p>
                <p>Sunday: By Appointment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
