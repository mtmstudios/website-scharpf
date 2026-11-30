import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import gruppenbildAsset from "@/assets/scharpf_gruppenbild_hochzeit.jpg.asset.json";

const KAPITEL = [
  { label: "Freitag früher Schluss", title: "4,5 Tage arbeiten. Freitag früher Schluss.", text: "Bei uns startet dein Wochenende Freitags bereits um 12:30 Uhr.", image: "/fotos/scharpf_terrasse.jpg", alt: "Einblick bei E. Scharpf: Freitag früher Schluss" },
  { label: "Teamaktivitäten", title: "Ein Team, das auch nach Feierabend zusammenkommt.", text: "Ob Go-Kart-Rennen, Wanderwochenende in den Bergen oder gemeinsames Grillen – wir unternehmen auch außerhalb der Arbeit etwas zusammen.", image: gruppenbildAsset.url, alt: "Einblick bei E. Scharpf: Teamaktivitäten" },
  { label: "Weiterbildung", title: "Weiterbildung, die dich weiterbringt.", text: "Von Produktschulungen bei VELUX bis zu individuellen Weiterbildungen unterstützen wir deine fachliche Entwicklung.", image: "/fotos/scharpf_velux.jpg", alt: "Einblick bei E. Scharpf: Weiterbildung" },
  { label: "Ausstattung", title: "Gut ausgestattet für gute Arbeit.", text: "Hochwertige Werkzeuge, moderne Arbeitsmittel und Arbeitskleidung stellen wir dir kostenfrei zur Verfügung.", image: "/fotos/scharpf_karriere_zimmerer.jpg", alt: "Einblick bei E. Scharpf: Ausstattung" },
  { label: "Fuhrpark", title: "Ein moderner Fuhrpark.", text: "Mit unseren gut ausgestatteten Fahrzeugen bist du für die Einsätze auf der Baustelle gerüstet.", image: "/fotos/scharpf_Transporter.jpg", alt: "Einblick bei E. Scharpf: Fuhrpark" },
  { label: "Mobilität", title: "Mobilität, die zu dir passt.", text: "Wähle zwischen JobRad und Deutschlandticket.", image: "/fotos/scharpf_firmengebaeude.jpg", alt: "Einblick bei E. Scharpf: Mobilität" },
  { label: "Altersvorsorge", title: "Heute schon an morgen denken.", text: "Mit einer betrieblichen Altersvorsorge unterstützen wir deine zusätzliche Absicherung.", image: "/fotos/Scharpf_Vater_und_Sohn.jpg", alt: "Einblick bei E. Scharpf: Altersvorsorge" },
  { label: "Kaffee & Wasser", title: "Kaffee am Morgen. Wasser für den Tag.", text: "Bei uns kannst du dich morgens mit Kaffee versorgen und bekommst kostenlos Wasser gestellt.", image: "/fotos/scharpf_ausstellung.jpg", alt: "Einblick bei E. Scharpf: Kaffee & Wasser" },
  { label: "Spannende Projekte", title: "Spannende Projekte:", text: "Du arbeitest an einzigartigen Gebäuden, die im Stadtbild sichtbar sind, und gestaltest das Stadtbild mit.", image: "/fotos/scharpf_restaurierung_02.jpg", alt: "Einblick bei E. Scharpf: Spannende Projekte" },
  { label: "Aus der Region", title: "Wir sind im Großraum Esslingen sehr aktiv, mit Baustellen aus der Region.", text: "Deine Werke siehst du auch in Zukunft in deinem Alltag.", image: "/fotos/scharpf_neubau.jpg", alt: "Einblick bei E. Scharpf: Aus der Region" },
] as const;

export function KarriereVorteile() {
  const [active, setActive] = useState(0);
  const kapitel = KAPITEL[active];
  if (!kapitel) return null;

  return (
    <section aria-labelledby="karriere-vorteile" className="bg-muted/40">
      <div className="mx-auto max-w-seite px-5 pt-6 pb-12 lg:px-8 lg:pt-8 lg:pb-16">
        <h2 id="karriere-vorteile" className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Darauf kannst du dich bei uns freuen
        </h2>
        <span className="mx-auto mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <div className="mt-6 grid overflow-hidden bg-foreground text-background lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
            {KAPITEL.map((item, index) => (
              <img key={item.label} src={item.image} alt={index === active ? item.alt : ""} aria-hidden={index !== active} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <div className="flex min-w-0 flex-col p-6 text-left sm:p-10">
            <div id="vorteile-kapitel" role="tabpanel" aria-labelledby={`vorteile-kapitel-${active}`} className="flex-1">
              <div key={active} className="animate-in fade-in duration-500 motion-reduce:animate-none">
                <p className="font-display text-2xl font-bold text-primary">{String(active + 1).padStart(2, "0")} / 10</p>
                <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-background sm:text-4xl">{kapitel.title}</h3>
                <p className="mt-6 text-lg leading-relaxed text-background/90">{kapitel.text}</p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex flex-1 gap-2" aria-hidden="true">
                {KAPITEL.map((item, index) => <span key={item.label} className={`h-1 flex-1 transition-colors ${index === active ? "bg-primary" : "bg-background/30"}`} />)}
              </div>
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0 rounded-full border border-background/60 text-background hover:bg-background/10 hover:text-background" aria-label="Nächstes Kapitel" title="Nächstes Kapitel" onClick={() => setActive((active + 1) % KAPITEL.length)}><ArrowRight /></Button>
            </div>
          </div>
        </div>
        <div role="tablist" aria-label="Zehn Vorteile bei E. Scharpf" className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-4 xl:grid-cols-5">
          {KAPITEL.map((item, index) => (
            <Button key={item.label} id={`vorteile-kapitel-${index}`} role="tab" aria-selected={active === index} aria-controls="vorteile-kapitel" variant={active === index ? "default" : "outline"} className="h-auto min-h-16 min-w-0 flex-col gap-1 whitespace-normal px-2 py-3" onClick={() => setActive(index)}>
              <span className="font-bold">{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}