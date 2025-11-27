export default function Footer() {
  return (
    <footer className="bg-black border-t border-warm-gold/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-deep-gold to-warm-gold flex items-center justify-center">
              <span className="text-black text-lg font-bold tracking-wider">TZ</span>
            </div>
            <span className="text-warm-gold text-lg font-light tracking-wide">SAAD</span>
          </div>

          <p className="text-warm-gold/60 font-light text-sm">
            © {new Date().getFullYear()} Saad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
