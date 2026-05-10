const eats = [
  { name: "Fisk & Skalldyr", desc: "Fersk fangst rett fra båtene — torsk, reker, krabbe. Enkelt, perfekt, norsk.", icon: "🦐" },
  { name: "Finnøytomat", desc: "Lokal tomat i alt. Salater, supper, chutney. En solmoden øytomat er en spirituell opplevelse.", icon: "🍅" },
  { name: "Lam & Sau", desc: "Lam fra kyståsene — helstekt, i gryter eller speket. En klassiker i Rogaland.", icon: "🐑" },
  { name: "Brød & Bakst", desc: "Håndverksbakerier over hele øya. Surdeig, kanelboller og flatbrød bakt på gamlemåten.", icon: "🍞" },
  { name: "Stavanger Matscene", desc: "45 min unna, en av Norges beste matbyer. Michelinstjerner, havnebudeer og den legendariske pizzaen på Fisketorget.", icon: "🍽️" },
  { name: "Øl & Cider", desc: "Lokale mikrobryggerier og eplecider fra Hardanger. Korn fra gamle møller. Drikk lokalt.", icon: "🍺" },
];

export default function FoodCulture() {
  return (
    <section id="food-culture" className="relative overflow-hidden bg-tomato-dark text-cream">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="mb-16 text-center">
          <p className="text-sand font-bold text-sm tracking-[0.3em] uppercase mb-2">Smat & Kultur</p>
          <h2 className="text-6xl md:text-8xl font-black leading-none">
            MAT &<br/>KULTUR
          </h2>
          <p className="mt-6 text-lg md:text-xl text-cream/70 max-w-2xl mx-auto">
            Kysten gir deg alt. Kortreist mat er ikke en trend her — det er bare 
            slik det alltid har vært. Tomater fra drivhuset, fisk fra båten, 
            lam fra åsen bak huset.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eats.map((e) => (
            <div
              key={e.name}
              className="group bg-cream/10 rounded-3xl p-8 backdrop-blur-sm border border-cream/10 hover:border-sand/40 transition-all duration-300 hover:bg-cream/15"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{e.icon}</div>
              <h3 className="text-xl font-black mb-2">{e.name}</h3>
              <p className="text-cream/70 leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { season: "Vår", months: "Apr–Jun", vibe: "🌱 Lyset kommer tilbake, drivhusene våkner", color: "from-forest-light/20" },
            { season: "Sommer", months: "Jun–Aug", vibe: "☀️ Festivalsesong, midnattssol, bading", color: "from-gold/20" },
            { season: "Høst", months: "Sep–Nov", vibe: "🍂 Høsting, stormfulle turer, kos inne", color: "from-cream-dark/20" },
            { season: "Vinter", months: "Des–Mar", vibe: "❄️ Nordlys, snø over fjorden, stillhet", color: "from-fjord-light/20" },
          ].map((s) => (
            <div key={s.season} className={`bg-gradient-to-br ${s.color} to-transparent rounded-2xl p-6 border border-cream/10`}>
              <h4 className="text-2xl font-black">{s.season}</h4>
              <p className="text-sand text-sm font-bold mt-1">{s.months}</p>
              <p className="text-cream/60 mt-2 text-sm">{s.vibe}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}