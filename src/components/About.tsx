import { Award, Shield, TrendingUp, Users } from 'lucide-react';

export default function About() {
  const badges = [
    { icon: Award, label: 'Certified Professional' },
    { icon: Shield, label: 'Trusted Advisor' },
    { icon: TrendingUp, label: '10+ Years Experience' },
    { icon: Users, label: '500+ Satisfied Clients' },
  ];

  return (
    <section id="about" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
            Your Partner in <span className="text-deep-gold">Excellence</span>
          </h2>
          <div className="w-24 h-px bg-deep-gold mx-auto mb-8" />
          <p className="text-warm-gold/70 text-lg font-light leading-relaxed">
            With over a decade of experience in luxury automotive sales and high-end real estate,
            Saad has built a reputation for unparalleled service, integrity, and results.
            Every transaction is handled with meticulous attention to detail and a commitment
            to exceeding expectations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={index}
                className="bg-black border border-warm-gold/20 p-6 text-center hover:border-deep-gold/40 transition-colors"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-deep-gold/20 to-transparent flex items-center justify-center">
                  <Icon className="text-deep-gold" size={32} />
                </div>
                <p className="text-warm-gold font-light tracking-wide">{badge.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
