const events = [
  { time: "Hele dagen", title: "Tomatmarked", desc: "Smak og kjøp 50+ arvestykker av tomater fra lokale dyrkere", icon: "🍅" },
  { time: "10:00", title: "Tomatkurs", desc: "Lær å lage norske tomatretter med lokale kokker", icon: "👨‍🍳" },
  { time: "12:00", title: "Tomatmesterskapet", desc: "Blindsmaking — kan du skille en Finnøy-tomat fra resten?", icon: "🏆" },
  { time: "14:00", title: "Live Musikk & Øyliv", desc: "Lokale band, fjordutsikt og den beste tomatsuppen du noensinne har smakt", icon: "🎵" },
  { time: "16:00", title: "Barnas Tomatkrig", desc: "Nettopp det det høres ut som. Ta med skiftekler!", icon: "💥" },
  { time: "18:00", title: "Havnefest", desc: "Sjømat, drikke og solnedgang over Ryfylke-øyene", icon: "🌅" },
];

const facts = [
  { number: "50+", label: "Tomatsorter dyrket" },
  { number: "2000+", label: "Besøkende hvert år" },
  { number: "1989", label: "Festivalen ble startet" },
  { number: "#1", label: "Tomatregion i Norge" },
];

export default function TomatoFestival() {
  return (
    <section id="tomato-festival" className="relative overflow-hidden bg-cream">
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-tomato via-gold to-forest-light" />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-tomato font-bold text-sm tracking-[0.3em] uppercase mb-2">Hver August</p>
            <h2 className="text-6xl md:text-8xl font-black text-fjord leading-none">
              TOMAT<br/>FESTIVALEN
            </h2>
            <p className="mt-4 text-lg md:text-xl text-fjord/70 max-w-lg">
              Hjertet og sjelen til Finnøy. Hver august forvandles denne lille øya 
              til Norges mest smakfulle feiring. Hvorfor tomater? Fordi Finnøy 
              dyrker de søteste, rødeste og mest legendariske tomatene i Norge — 
              nært av midnattssol og salt sjøluft.
            </p>
          </div>
          <div className="text-8xl md:text-[12rem] wiggle leading-none select-none">🍅</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {facts.map((f) => (
            <div key={f.label} className="bg-tomato/10 rounded-2xl p-6 text-center">
              <div className="text-3xl md:text-5xl font-black text-tomato">{f.number}</div>
              <div className="text-xs md:text-sm text-fjord/60 mt-1 font-medium">{f.label}</div>
            </div>
          ))}
        </div>

        <h3 className="text-3xl font-black text-fjord mb-8">
          📋 Program for dagen
        </h3>
        <div className="space-y-4">
          {events.map((e) => (
            <div
              key={e.title}
              className="group flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-2 border-transparent hover:border-tomato/30"
            >
              <div className="text-4xl">{e.icon}</div>
              <div className="bg-tomato text-cream font-bold px-4 py-2 rounded-full text-xs md:text-sm min-w-[90px] text-center">
                {e.time}
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-fjord group-hover:text-tomato transition-colors">
                  {e.title}
                </h4>
                <p className="text-fjord/60 mt-1 text-sm md:text-base">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://tomatfestivalen.no"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-tomato text-cream font-black text-lg md:text-xl rounded-full hover:scale-110 transition-transform shadow-lg shadow-tomato/30"
          >
            Besøk Tomatfestivalen.no →
          </a>
        </div>
      </div>
    </section>
  );
}