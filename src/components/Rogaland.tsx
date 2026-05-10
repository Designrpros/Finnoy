const places = [
  {
    name: "Preikestolen",
    aka: "Pulpit Rock",
    distance: "1t fra Finnøy",
    desc: "Den ikoniske klippen 604m over Lysefjorden. En 2-timers tur til en av verdens mest fotograferte utsikter. Dra tidlig, dra i tåke, dra i sol — alltid spektakulært.",
    icon: "🏔️",
    tag: "MÅ SE",
  },
  {
    name: "Kjerag",
    aka: "Kjeragbolten",
    distance: "2t fra Finnøy",
    desc: "Sprekker og steiner 984m over fjorden. En 5-timers rundtur. Ikke for sarte sjeler — men spenningen er total.",
    icon: "🪨",
    tag: "ADRENALIN",
  },
  {
    name: "Lysefjorden",
    aka: "Lysfjorden",
    distance: "45min fra Finnøy",
    desc: "42km med dramatisk fjordlandskap. Ta en RIB-tur, kajakk eller sightseeing-ferge fra Stavanger. Klippene stiger rett opp fra det mørke vannet.",
    icon: "🌊",
    tag: "NATURE",
  },
  {
    name: "Gamle Stavanger",
    aka: "Gamlebyen",
    distance: "45min fra Finnøy",
    desc: "Brosteinsbelagte gater, hvite trehus og Norsk Hermetikkmuseum. En av Nord-Europas best bevarte gamle bydeler. Kaffebarer overalt.",
    icon: "🏘️",
    tag: "KULTUR",
  },
  {
    name: "Sverd i Fjell",
    aka: "Sverdene",
    distance: "40min fra Finnøy",
    desc: "Tre gigantiske bronsesverd plantet i strandlinjen, til minne om slaget i Hafrsfjord der Norge ble samlet i 872. Rå vikingenergi.",
    icon: "⚔️",
    tag: "VIKING",
  },
  {
    name: "Månafossen",
    aka: "Måna-fossen",
    distance: "50min fra Finnøy",
    desc: "Rogalands største foss — 92m med dundrende vannfall. En kort, men bratt tur til utkikkspunktet. Villt, kraftfullt og mindre folk enn på Preikestolen.",
    icon: "💦",
    tag: "SKJULTE PERLE",
  },
  {
    name: "Kongeparken",
    aka: "Kongeparken",
    distance: "40min fra Finnøy",
    desc: "Norges beste fornøyelsespark for familier. Berg-og-dal-baner, vannattraksjoner og den enorme Brumle-bjørnen. Perfekt dagstur med barna.",
    icon: "🎢",
    tag: "FAMILIE",
  },
  {
    name: "Jæren Strender",
    aka: "Sola og Jæren",
    distance: "1t fra Finnøy",
    desc: "Sandslettene som strekker seg kilometer-vis. Surfere rir på Nordsjøens bølger, selv om vinteren. Sola strand er lokal favoritt.",
    icon: "🏄",
    tag: "KYST",
  },
];

export default function Rogaland() {
  return (
    <section id="rogaland" className="relative overflow-hidden bg-cream">
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-r from-forest via-fjord-light to-fjord" />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="mb-16">
          <p className="text-forest font-bold text-sm tracking-[0.3em] uppercase mb-2">Utover øya</p>
          <h2 className="text-6xl md:text-8xl font-black text-fjord leading-none">
            ROGALAND<br/>EVENTYR
          </h2>
          <p className="mt-6 text-lg md:text-xl text-fjord/70 max-w-2xl">
            Finnøy ligger i hjertet av Rogaland — Norges eventyrhovedstad. 
            Verdensklasse fotturer, vikinghistorie, fjordcruise og Nordsjø-strender 
            er alle bare en time eller to unna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {places.map((p, i) => (
            <div
              key={p.name}
              className={`group relative bg-white rounded-3xl overflow-hidden
                border-2 border-fjord/5 hover:border-tomato/40
                transition-all duration-500 hover:shadow-xl hover:shadow-tomato/10
                ${i === 0 ? "md:col-span-2" : ""}
              `}
            >
              <div className="p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{p.icon}</span>
                    <div>
                      <h3 className="text-2xl font-black text-fjord group-hover:text-tomato transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-fjord/40 text-sm font-medium">{p.aka}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 ml-0 sm:ml-auto">
                    <span className="bg-fjord/5 text-fjord/60 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      📍 {p.distance}
                    </span>
                    <span className="bg-tomato/10 text-tomato text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                      {p.tag}
                    </span>
                  </div>
                </div>
                <p className="text-fjord/60 leading-relaxed text-lg">{p.desc}</p>
              </div>
              <div className="h-1 bg-gradient-to-r from-tomato via-gold to-forest-light opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}