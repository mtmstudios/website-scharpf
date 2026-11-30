import { createFileRoute, Link } from "@tanstack/react-router";
import { BewerbungsButton } from "@/components/bewerbungs-modal";
import { Section } from "@/components/sections";
import gruppenbildAsset from "@/assets/scharpf_gruppenbild_hochzeit.jpg.asset.json";
import karriereEinstiegAsset from "@/assets/karriere-handwerk-einstieg.jpg.asset.json";
import vorteilHandwerk from "@/assets/vorteil-handwerk.jpg";
import vorteilTeam from "@/assets/vorteil-team.jpg";
import vorteilGeld from "@/assets/vorteil-geld.jpg";
import vorteilGeschafft from "@/assets/vorteil-geschafft.jpg";
import vorteilKarriere from "@/assets/vorteil-karriere.jpg";
import vorteilHolz from "@/assets/vorteil-holz.jpg";
import { KarriereArbeitstag } from "@/components/karriere-arbeitstag";
import { KARRIERE_STELLENGRUPPEN } from "@/lib/karriere-stellen";
import { Button } from "@/components/ui/button";
import { History, Layers, Castle, Factory, GraduationCap, ClipboardList, Award, ArrowRight, House, Hammer, Wrench } from "lucide-react";

export const Route = createFileRoute("/karriere/")({
  head: () => ({
    meta: [
      { title: "Zimmerer & Dachdecker Jobs Esslingen – E. Scharpf GmbH" },
      { property: "og:title", content: "Karriere und Handwerk bei E. Scharpf in Esslingen" },
      { property: "og:description", content: "Entdecke unsere drei Gewerke, einen typischen Arbeitstag und deine beruflichen Möglichkeiten bei E. Scharpf." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "description",
        content:
          "Deine Wunschstelle bei uns: Wir suchen Zimmerer und Dachdecker (m/w/d). Traditionelles Handwerk trifft modernste Technik – im Familienbetrieb Esslingen.",
      },
    ],
  }),
  component: Karriere,
});

// „Das musst du mitbringen" – Punkte wörtlich aus dem XD.
const ANFORDERUNGEN = [
  "Du hast eine abgeschlossene Ausbildung als Zimmerer oder Dachdecker oder bringst vergleichbare handwerkliche Erfahrung mit.",
  "Du verfügst über handwerkliches Geschick, räumliches Vorstellungsvermögen und technisches Verständnis.",
  "Du bist körperlich belastbar, schwindelfrei und packst gerne mit an. Egal ob in der Werkhalle oder auf der Baustelle.",
  "Du bist teamfähig, zuverlässig und verantwortungsbewusst.",
  "Du arbeitest präzise und mit einem hohen Qualitätsbewusstsein.",
] as const;

function Karriere() {
  return (
    <div className="text-center [&_h2]:mx-auto [&_h3]:mx-auto [&_span[aria-hidden=true]]:mx-auto">
      <section aria-labelledby="karriere-einstieg" className="relative isolate overflow-hidden">
        <img
          src={karriereEinstiegAsset.url}
          alt="Zwei Handwerker bei E. Scharpf arbeiten gemeinsam an einer Dachkonstruktion"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-foreground/65" aria-hidden="true" />
        <div className="mx-auto flex min-h-96 max-w-seite flex-col items-center justify-center px-5 py-12 lg:min-h-[28rem] lg:px-8 lg:py-16">
        <h1 id="karriere-einstieg" className="font-display text-4xl font-bold text-primary-foreground sm:text-5xl">
          Karriere bei E. Schapf
        </h1>
        <h2 className="mt-8 w-full max-w-5xl break-words font-display text-[3.1689rem] leading-tight font-bold text-primary-foreground sm:text-[4.7535rem]">
          Handwerk mit Anspruch. Karriere mit Perspektive.
        </h2>
        <span className="mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-primary-foreground/90">
          {`80 Jahre Erfahrung, drei Generationen und rund 40 Mitarbeitende. Bei E. Scharpf Holzbau Restaurierung in Esslingen vereinen wir drei Gewerke unter einem Dach: Zimmerer, Dachdecker und Klempner. Hier lernst du von erfahrenen Profis, arbeitest an außergewöhnlichen Projekten und hast beste Möglichkeiten, dich beruflich weiterzuentwickeln.\n\n`}
        </p>
        </div>
        <div className="mx-auto max-w-seite px-5 pb-8 lg:px-8">
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-14 w-full px-8 text-lg sm:w-auto sm:min-w-64">
            <a href="#betrieb-kennenlernen">Betrieb kennenlernen</a>
          </Button>
          <Button asChild size="lg" className="h-14 w-full px-8 text-lg sm:w-auto sm:min-w-64">
            <a href="#offene-stellen">Offene Stellen</a>
          </Button>
        </div>
        <h2 className="font-display text-4xl font-bold text-primary-foreground sm:text-5xl">
          {"\n\nWerde Teil unseres Teams"}
        </h2>
        <span className="mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/90">
          {`Ob Zimmerer, Dachdecker, Klempner oder Bauhelfer: Wir suchen Menschen,\ndie mit Leidenschaft bauen – und bieten dafür mehr als andere.`}
        </p>
        </div>
      </section>

      {/* Deine Wunschstelle bei uns */}
      <Section className="!pt-6 lg:!pt-6">
        <div>
          <BewerbungsButton>Jetzt bewerben</BewerbungsButton>
        </div>

        <h2 id="betrieb-kennenlernen" className="mt-12 scroll-mt-32 font-display text-[2.1126rem] leading-tight font-bold text-primary sm:text-[3.169rem]">
          Warum Handwerk Zukunft hat
        </h2>
        <span className="mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <h1 className="mx-auto mt-6 max-w-5xl break-words font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
          Entdecke die Vielfalt und das Zukunftspotential einer Karriere im Handwerk
        </h1>
        <div className="mt-8 grid gap-5 sm:grid-cols-6">
          {([
            ["KI kann viel. Bauen bleibt Handwerk.", "KI verändert viele Berufe. Aber ein Dach decken, einen Dachstuhl bauen oder ein historisches Gebäude restaurieren? Dafür braucht es auch in Zukunft Menschen, die ihr Handwerk verstehen und selbst anpacken.", vorteilHandwerk],
            ["Zusammen arbeiten. Zusammen weiterkommen.", "Bei uns arbeiten erfahrene Fachkräfte, junge Gesellen und Azubis Seite an Seite. Man lernt voneinander, hilft sich gegenseitig – und der Humor kommt bei uns auch nicht zu kurz.", vorteilTeam],
            ["Eigenes Geld. Sichere Perspektiven.", "Du verdienst schon während deiner Ausbildung dein eigenes Geld und legst mit deinem handwerklichen Können den Grundstein für eine berufliche und finanziell attraktive Zukunft.", vorteilGeld],
            ["Abends sehen, was man geschafft hat.", "Du packst mit an, arbeitest im Team und kannst am Ende des Tages stolz auf das sein, was wir gemeinsam geschaffen haben.", vorteilGeschafft],
            ["Eine Ausbildung. Viele Karrierewege.", "Mit einer Ausbildung im Handwerk stehen dir viele Türen offen. Du kannst dich vom Gesellen zum Vorarbeiter oder Meister entwickeln. Und auch darüber hinaus gibt es viele Möglichkeiten – vom Techniker über ein Studium bis hin zum eigenen Betrieb.", vorteilKarriere],
            ["Bau mit Holz. Gestalte Zukunft.", "Mit Holz arbeitest du mit einem nachwachsenden Rohstoff und kannst dazu beitragen, Gebäude ressourcenbewusst und langlebig zu gestalten.", vorteilHolz],
          ] as const).map(([title, text, img], i) => {
            const bildKachel = i === 0 || i === 3 || i === 4;
            return (
            <div
              key={title}
              tabIndex={0}
              className={`group relative flex h-144 min-w-0 flex-col overflow-hidden rounded-lg border border-border text-left outline-none focus-visible:ring-2 focus-visible:ring-primary ${bildKachel ? "bg-card sm:col-span-4" : "bg-primary sm:col-span-2"}`}
            >
              <div className={`relative min-h-0 flex-1 ${bildKachel ? "" : "flex items-center p-6"}`}>
              <img
                src={img}
                alt=""
                loading="lazy"
                width={1024}
                height={768}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${bildKachel ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus:opacity-100"}`}
              />
              <div className="absolute inset-0 bg-foreground/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100" aria-hidden="true" />
              {!bildKachel && <h3 className="relative font-display text-2xl font-bold leading-snug text-primary-foreground group-hover:opacity-0 group-focus:opacity-0">{title}</h3>}
              <div className="absolute inset-0 flex items-center overflow-y-auto p-6 pb-12 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100">
                <p className="text-lg leading-relaxed text-primary-foreground">{text}</p>
              </div>
              <span className={`absolute bottom-2 left-2 rounded bg-foreground/70 px-2 py-0.5 text-[10px] font-medium text-background ${bildKachel ? "" : "opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100"}`}>Mit KI erstellt</span>
              </div>
              {bildKachel && <div className="flex min-h-28 items-start bg-card p-5"><h3 className="font-display text-2xl font-bold leading-snug text-card-foreground">{title}</h3></div>}
            </div>
            );
          })}
        </div>
        <h2 className="mx-auto mt-12 max-w-5xl break-words font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
          7 GRÜNDE, WARUM E. SCHARPF DEIN NÄCHSTER ARBEITGEBER WIRD
        </h2>
      </Section>

      <section aria-labelledby="warum-scharpf" className="relative isolate overflow-hidden">
        <img
          src={gruppenbildAsset.url}
          alt="Das Team von E. Scharpf bei einer gemeinsamen Feier"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-foreground/80" aria-hidden="true" />
        <div className="mx-auto max-w-seite px-5 py-12 lg:px-8 lg:py-16">
          <h2 id="warum-scharpf" className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
            Warum E. Scharpf?
          </h2>
          <span className="mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
          <ul className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {([
              ["Traditionelles Handwerk. Moderne Arbeitsweisen.", "Seit drei Generationen verbinden wir Erfahrung mit moderner Technik und arbeiten gemeinsam an spannenden Bauprojekten. Wir schreiben gemeinsam Geschichte und deine Arbeit ist Jahrhunderte später noch sichtbar.", History],
              ["Drei Gewerke, viele Möglichkeiten.", "Zimmerer, Dachdecker und Klempner arbeiten bei uns unter einem Dach – und lernen dabei auch die Arbeit der anderen Gewerke kennen.", Layers],
              ["Projekte, die nicht alltäglich sind.", "Vom modernen Holzbau bis zur Restaurierung historisch bedeutsamer Gebäude (Burgen, Schlösser, Kirchen etc.) erwarten dich abwechslungsreiche und anspruchsvolle Aufgaben.", Castle],
              ["Moderne Fertigung trifft echtes Handwerk.", "Mit unserer eigenen Vorfertigung verbinden wir präzise Arbeit in der Werkhalle mit handwerklichem Können auf der Baustelle.", Factory],
              ["Von Profis lernen. Teil einer Gemeinschaft sein.", "Bei uns lernst du von erfahrenen Handwerkern in unterschiedlichen Teams und auf verschiedenen Baustellen. Ein eigener Ausbildungsleiter begleitet dich durch deine Ausbildung – und mit bis zu acht Azubis bist du Teil einer Gemeinschaft, in der ihr euch gegenseitig unterstützt und voneinander lernt.", GraduationCap],
              ["Gemeinsam planen. Eigenständig umsetzen.", "Bei unseren Azubiprojekten übernehmt ihr selbst das Ruder: Ihr plant, organisiert und setzt eure Projekte eigenständig um – vom ersten Entwurf bis zum fertigen Ergebnis. So lernt ihr früh, Verantwortung zu übernehmen und eigene Lösungen zu entwickeln.", ClipboardList],
              ["Nachwuchs fördern. Zukunft gestalten.", "Mit unserer Bildungspartnerschaft und innovativen Berufsorientierung zeigen wir jungen Menschen, was im Handwerk steckt. Für dieses Engagement wurden wir 2025 mit dem SCHULEWIRTSCHAFT-Preis ausgezeichnet.", Award],
            ] as const).map(([title, text, Icon]) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-primary-foreground">{title}</h3>
                  <p className="mt-2 text-primary-foreground/90">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Darauf kannst du dich bei uns freuen
        </h2>
        <span className="mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[
            ["4,5 Tage arbeiten. Freitag früher Schluss.", "Bei uns startet dein Wochenende Freitags bereits um 12:30 Uhr."],
            ["Ein Team, das auch nach Feierabend zusammenkommt.", "Ob Go-Kart-Rennen, Wanderwochenende in den Bergen oder gemeinsames Grillen – wir unternehmen auch außerhalb der Arbeit etwas zusammen."],
            ["Weiterbildung, die dich weiterbringt.", "Von Produktschulungen bei VELUX bis zu individuellen Weiterbildungen unterstützen wir deine fachliche Entwicklung."],
            ["Gut ausgestattet für gute Arbeit.", "Hochwertige Werkzeuge, moderne Arbeitsmittel und Arbeitskleidung stellen wir dir kostenfrei zur Verfügung."],
            ["Ein moderner Fuhrpark.", "Mit unseren gut ausgestatteten Fahrzeugen bist du für die Einsätze auf der Baustelle gerüstet."],
            ["Mobilität, die zu dir passt.", "Wähle zwischen JobRad und Deutschlandticket."],
            ["Heute schon an morgen denken.", "Mit einer betrieblichen Altersvorsorge unterstützen wir deine zusätzliche Absicherung."],
            ["Kaffee am Morgen. Wasser für den Tag.", "Bei uns kannst du dich morgens mit Kaffee versorgen und bekommst kostenlos Wasser gestellt."],
            ["Spannende Projekte:", "Du arbeitest an einzigartigen Gebäuden, die im Stadtbild sichtbar sind, und gestaltest das Stadtbild mit."],
            ["Wir sind im Großraum Esslingen sehr aktiv, mit Baustellen aus der Region.", "Deine Werke siehst du auch in Zukunft in deinem Alltag."],
          ].map(([title, text]) => (
            <div key={title} className="flex gap-3">
              <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5L20 7" />
              </svg>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <KarriereArbeitstag />

      </Section>

      {/* Beschreibung deiner Stelle */}
      <Section muted className="pt-0">
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Stellenbeschreibung:
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Ob Neubau von Dachstühlen, Holzhäusern, Fassaden oder die
            fachgerechte Restaurierung historischer Fachwerkhäuser, bei uns
            trifft traditionelles Handwerk auf modernste Technik. Gemeinsam
            fertigen wir Bauteile wie Dach- oder Wandelemente in unserer
            Werkhalle vor, komplett mit Dämmung und Lattung. Anschließend werden
            sie transportiert und auf der Baustelle passgenau wieder montiert.
            Das bedeutet witterungsunabhängige Arbeit, beste Qualität und
            sichere Installation.
          </p>
          <p>
            Wir bieten dir abwechslungsreiche Aufgaben im Neubau, in der
            Sanierung und besonders in der Restaurierung historischer Gebäude.
            Bei uns sicherst Du den Erhalt traditioneller Bausubstanz und setzt
            zugleich modernste Technik für neue Bauprojekte ein. Dabei
            arbeitest du mit ökologisch unbedenklichen Materialien, unterstützt
            von einem starken Team, das Qualität und Präzision großschreibt.
          </p>
        </div>
      </Section>


      {/* Das musst du mitbringen */}
      <Section muted>
        <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Das musst du mitbringen:
        </h2>
        <ul className="mt-8 max-w-3xl space-y-4">
          {ANFORDERUNGEN.map((a) => (
            <li key={a} className="flex gap-3 text-base text-foreground/90">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-1 shrink-0 text-primary"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{a}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <BewerbungsButton>Jetzt bewerben</BewerbungsButton>
        </div>
      </Section>
      <Section id="offene-stellen" className="scroll-mt-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase text-primary">Offene Stellen</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">Zwölf Wege, bei uns anzufangen</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Von der Ausbildung über die Gesellen- und Vorarbeiterstelle bis zur Meisterstelle – im Dachdecker-, Zimmerer- und Klempnerhandwerk. Jede Stelle hat ihre eigene Seite mit allen Details.</p>
        </div>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-2 xl:grid-cols-4">
          {KARRIERE_STELLENGRUPPEN.map((gruppe) => {
            const Icon = gruppe.titel === "Dachdecker" ? House : gruppe.titel === "Zimmerer" ? Hammer : gruppe.titel === "Klempner" ? Wrench : GraduationCap;
            return (
              <div key={gruppe.titel} className="space-y-4">
                <div className="relative isolate flex min-h-24 items-center gap-3 overflow-hidden rounded-md border-l-4 border-primary px-5 py-4">
                  <img src={gruppe.bild} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                  <div className="absolute inset-0 -z-10 bg-foreground/65" aria-hidden="true" />
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></span>
                  <h3 className="font-display text-lg font-bold text-primary-foreground">{gruppe.titel}</h3>
                </div>
                {gruppe.stellen.map(stelle => (
                  <article key={stelle.to} className={`flex min-h-52 flex-col rounded-md border border-border bg-card p-5 shadow-sm ${stelle.verfuegbar ? "" : "opacity-60"}`}>
                    <h4 className="font-display text-lg font-bold text-foreground">{stelle.titel}</h4>
                    <span className="mt-3 h-0.5 w-8 bg-primary" aria-hidden="true" />
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{stelle.text}</p>
                    {stelle.verfuegbar ? (
                      <Button asChild variant="link" className="mt-4 h-auto justify-between p-0">
                        <Link to={stelle.to} aria-label={`Stelle ansehen: ${stelle.titel}`}>Stelle ansehen<ArrowRight className="h-4 w-4" /></Link>
                      </Button>
                    ) : <p className="mt-4 text-sm font-semibold text-muted-foreground">Aktuell keine Ausbildung</p>}
                  </article>
                ))}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
