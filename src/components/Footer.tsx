export default function Footer() {
  return (
    <footer className="bg-slate-dark text-cream/60">
      <div className="bg-tomato py-2 overflow-hidden">
        <div className="marquee-track flex whitespace-nowrap gap-8" style={{ animationDirection: "reverse" }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-cream font-bold text-[10px] md:text-sm tracking-widest uppercase">
              🌊 Se deg på Finnøy • Velkommen • Welcome • Tomatfestivalen • Rogaland • Norge 🍅
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-3xl font-black text-cream mb-4">🍅 FINNØY</h3>
            <p className="leading-relaxed italic">
              Et kjærlighetsbrev til en øy i Rogaland. 
              Laget for Mamma — som nettopp flyttet hit og trenger å vite 
              alt det fantastiske om dette stedet.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-cream mb-4">Utforsk</h4>
            <ul className="space-y-2">
              <li><a href="#tomato-festival" className="hover:text-tomato transition-colors">Tomatfestivalen</a></li>
              <li><a href="#on-finnoy" className="hover:text-tomato transition-colors">På Finnøy</a></li>
              <li><a href="#rogaland" className="hover:text-tomato transition-colors">Rogaland Eventyr</a></li>
              <li><a href="#food-culture" className="hover:text-tomato transition-colors">Mat & Kultur</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-cream mb-4">Nyttige Lenker</h4>
            <ul className="space-y-2">
              <li><a href="https://tomatfestivalen.no" target="_blank" rel="noopener noreferrer" className="hover:text-tomato transition-colors">Tomatfestivalen ↗</a></li>
              <li><a href="https://www.fjordnorway.com/en/destinations/finnoy" target="_blank" rel="noopener noreferrer" className="hover:text-tomato transition-colors">Fjord Norge – Finnøy ↗</a></li>
              <li><a href="https://www.visitnorway.com/places-to-go/fjord-norway/the-stavanger-region/" target="_blank" rel="noopener noreferrer" className="hover:text-tomato transition-colors">Visit Stavanger Region ↗</a></li>
              <li><a href="https://lysefjorden365.com" target="_blank" rel="noopener noreferrer" className="hover:text-tomato transition-colors">Lysefjorden 365 ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>Laget med 🍅 og ❤️ for Finnøy</p>
          <p className="font-mono text-cream/40">59.1808° N, 5.9081° E</p>
        </div>
      </div>
    </footer>
  );
}