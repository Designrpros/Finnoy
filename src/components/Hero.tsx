export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-fjord">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-tomato/30 rounded-full blur-3xl float-slow" />
        <div className="absolute top-1/3 right-0 w-60 h-60 md:w-80 md:h-80 bg-fjord-pale/20 rounded-full blur-3xl float-medium" />
        <div className="absolute bottom-0 left-1/4 w-56 h-56 md:w-72 md:h-72 bg-gold/20 rounded-full blur-3xl float-fast" />
      </div>

      <div className="absolute top-0 left-0 right-0 bg-tomato py-2 overflow-hidden z-10">
        <div className="marquee-track flex whitespace-nowrap gap-8">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-cream font-bold text-[10px] md:text-sm tracking-widest uppercase">
              🍅 Tomatfestivalen • Fjord Norge • Øyliv • Rogaland • Finnøy 🌊
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="text-6xl md:text-9xl spin-slow mb-6">🍅</div>

        <h1 className="text-7xl sm:text-9xl md:text-[12rem] lg:text-[14rem] font-black text-cream leading-none tracking-tighter drop-shadow-2xl break-words">
          FINNØY
        </h1>

        <div className="mt-6 flex items-center gap-3 md:gap-4">
          <div className="h-1 w-8 md:w-20 bg-tomato rounded-full" />
          <p className="text-lg md:text-4xl text-cream/90 font-light tracking-wide">
            Tomater · Fjorder · Øyliv
          </p>
          <div className="h-1 w-8 md:w-20 bg-tomato rounded-full" />
        </div>

        <p className="mt-8 max-w-md text-cream/70 text-base md:text-xl leading-relaxed px-2">
          Din personlige guide til alt på denne lille øya i Rogaland — 
          fra den legendariske Tomatfestivalen til fotturer, kajakk og den ville 
          norske kysten.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
          <a
            href="#tomato-festival"
            className="px-8 py-4 bg-tomato text-cream font-bold text-lg rounded-full pulse-glow hover:scale-105 transition-transform text-center"
          >
            🍅 Tomatfestivalen
          </a>
          <a
            href="#rogaland"
            className="px-8 py-4 bg-cream/10 text-cream font-bold text-lg rounded-full border-2 border-cream/30 hover:bg-cream/20 transition-all text-center"
          >
            🏔️ Utforsk Rogaland
          </a>
        </div>

        <div className="absolute bottom-10 animate-bounce">
          <svg className="w-8 h-8 text-cream/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}