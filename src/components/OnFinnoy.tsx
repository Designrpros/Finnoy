const activities = [
  {
    title: "Øyhopping",
    desc: "Finnøy er egentlig en klynge av øyer — Fogn, Talgje og hovedøya. Lei en båt eller ta fergen for å hoppe mellom dem. Hver øy har sin egen sjel.",
    icon: "⛵",
    color: "bg-fjord-light/60",
  },
  {
    title: "Kajakk langs Ryfylke-kysten",
    desc: "Padle gjennom skjermede viker og åpne strekk med Lysefjordsfjellene som bakteppe. Rolige vann for nybegynnere, villere ruter for proffene.",
    icon: "🛶",
    color: "bg-fjord-pale/60",
  },
  {
    title: "Fiske & Krabbefangst",
    desc: "Kast ut snøret fra svabergene eller lei en båt. Torsk, makrell, lysing — havet her gir alt. Barna elsker krabbefangst i fjæra ved lavvann.",
    icon: "🐟",
    color: "bg-forest-light/60",
  },
  {
    title: "Fotturer & Kyststier",
    desc: "Dramatiske kyststier, rullende grønne bakker og panoramautsikt. Talgje-stien gir deg 360° utsikt over hele Ryfylke-skjærgården.",
    icon: "🥾",
    color: "bg-forest/50",
  },
  {
    title: "Bading & Strender",
    desc: "Ja, nordmenn bader! Finn skjulte viker med overraskende klart vann på varme sommerdager. Svelvik på Fogn er en lokal favoritt.",
    icon: "🏖️",
    color: "bg-sand/60",
  },
  {
    title: "Drivhusene",
    desc: "Finnøys tomatarv lever hele året. Besøk drivhusene der tomatene modnes under glass, selv i mørket om vinteren. Smak forskjellen.",
    icon: "🏡",
    color: "bg-tomato/50",
  },
];

export default function OnFinnoy() {
  return (
    <section id="on-finnoy" className="relative overflow-hidden bg-fjord text-cream">
      <div className="absolute top-0 left-0 right-0 text-cream/5 text-[15rem] md:text-[20rem] leading-none font-black select-none overflow-hidden">
        ØYENE
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="mb-16 md:mb-20">
          <p className="text-gold font-bold text-sm tracking-[0.3em] uppercase mb-2">Livet på øyene</p>
          <h2 className="text-6xl md:text-8xl font-black leading-none">
            PÅ<br/>FINNØY
          </h2>
          <p className="mt-6 text-lg md:text-xl text-cream/70 max-w-2xl">
            Forbundet til fastlandet via Finnøytunnelen og broer, men likevel en verden for seg selv. 
            Her møtes havet og den fruktbare jorda — der fiskere og bønder deler den samme solnedgangen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <div
              key={a.title}
              className={`group relative overflow-hidden rounded-3xl p-8 ${a.color} backdrop-blur-sm
                ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}
                ${i % 2 === 0 ? "md:translate-y-0" : "md:translate-y-8"}
                hover:-translate-y-2 transition-all duration-500
              `}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-tomato/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="text-5xl mb-4">{a.icon}</div>
                <h3 className="text-2xl font-black text-fjord-dark mb-3">{a.title}</h3>
                <p className="text-cream/90 font-medium leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-cream/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm border border-cream/10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="text-8xl float-slow">🗺️</div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-black mb-2">Kom seg rundt</h3>
              <p className="text-cream/70 text-lg">
                Finnøytunnelen forbinder øyene med fastlandet (E39). 
                Lokalbusser går fra Stavanger via Rennesøy. På øyene er bil eller sykkel 
                din beste venn — tingene ligger spredt, og veiene er fantastiske.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
