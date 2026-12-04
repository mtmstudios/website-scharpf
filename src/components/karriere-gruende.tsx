import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import gruppenbildAsset from "@/assets/scharpf_gruppenbild_hochzeit.jpg.asset.json";
import gemeinschaftAsset from "@/assets/scharpf_team_radladerschaufel.jpg.asset.json";
import projektAsset from "@/assets/scharpf_rundholzfassade_projekt.jpg.asset.json";
import vorfertigungAsset from "@/assets/scharpf_aufstockung_03.jpg.asset.json";
import nachwuchsAsset from "@/assets/scharpf_berufsorientierung.jpg.asset.json";
import azubiProjektAsset from "@/assets/azubi-projekt-punkt-6.jpg.asset.json";

const KAPITEL = [
  { label: "Tradition", title: "Traditionelles Handwerk. Moderne Arbeitsweisen.", text: "Seit drei Generationen verbinden wir Erfahrung mit moderner Technik und arbeiten gemeinsam an spannenden Bauprojekten. Wir schreiben gemeinsam Geschichte und deine Arbeit ist Jahrhunderte später noch sichtbar.", image: "/fotos/scharpf_dachstuhl.jpg", alt: "Holzkonstruktion von E. Scharpf" },
  { label: "Drei Gewerke", title: "Drei Gewerke, viele Möglichkeiten.", text: "Zimmerer, Dachdecker und Klempner arbeiten bei uns unter einem Dach – und lernen dabei auch die Arbeit der anderen Gewerke kennen.", image: gruppenbildAsset.url, alt: "Das Team von E. Scharpf bei einer gemeinsamen Feier" },
  { label: "Besondere Projekte", title: "Projekte, die nicht alltäglich sind.", text: "Vom modernen Holzbau bis zur Restaurierung historisch bedeutsamer Gebäude (Burgen, Schlösser, Kirchen etc.) erwarten dich abwechslungsreiche und anspruchsvolle Aufgaben.", image: projektAsset.url, alt: "Rundholzfassade aus Naturstämmen, gebaut von E. Scharpf" },
  { label: "Vorfertigung", title: "Moderne Fertigung trifft echtes Handwerk.", text: "Mit unserer eigenen Vorfertigung verbinden wir präzise Arbeit in der Werkhalle mit handwerklichem Können auf der Baustelle.", image: vorfertigungAsset.url, alt: "Aufstockung in Holzbauweise von E. Scharpf" },
  { label: "Gemeinschaft", title: "Von Profis lernen. Teil einer Gemeinschaft sein.", text: "Bei uns lernst du von erfahrenen Handwerkern in unterschiedlichen Teams und auf verschiedenen Baustellen. Ein eigener Ausbildungsleiter begleitet dich durch deine Ausbildung – und mit bis zu acht Azubis bist du Teil einer Gemeinschaft, in der ihr euch gegenseitig unterstützt und voneinander lernt.", image: gemeinschaftAsset.url, alt: "Das Team von E. Scharpf gemeinsam in einer Radladerschaufel bei einer Werksbesichtigung" },
  { label: "Azubiprojekte", title: "Gemeinsam planen. Eigenständig umsetzen.", text: "Bei unseren Azubiprojekten übernehmt ihr selbst das Ruder: Ihr plant, organisiert und setzt eure Projekte eigenständig um – vom ersten Entwurf bis zum fertigen Ergebnis. So lernt ihr früh, Verantwortung zu übernehmen und eigene Lösungen zu entwickeln.", image: azubiProjektAsset.url, alt: "Holzpavillon als Azubiprojekt in der Werkhalle von E. Scharpf" },
  { label: "Nachwuchs fördern", title: "Nachwuchs fördern. Zukunft gestalten.", text: "Mit unserer Bildungspartnerschaft und innovativen Berufsorientierung zeigen wir jungen Menschen, was im Handwerk steckt. Für dieses Engagement wurden wir 2025 mit dem SCHULEWIRTSCHAFT-Preis ausgezeichnet.", image: nachwuchsAsset.url, alt: "Berufsorientierung bei E. Scharpf mit einer Gruppe junger Menschen" },
] as const;

const BILDBESCHRIFTUNGEN = [
  "Alte Feuerwache Esslingen",
  "Traditionelles Handwerk",
  "Wilhelma Armour Tiger Anlage",
  "Dach- und Wandelemente",
  "Besichtigung Ladenburger 2024",
  'Azubi Projekt "Heuraufe"',
  "Schülertag 2025",
] as const;

export function KarriereGruende() {
  const [active, setActive] = useState(0);
  const kapitel = KAPITEL[active];
  if (!kapitel) return null;

  return (
    <section aria-labelledby="warum-scharpf" className="bg-muted/40">
      <div className="mx-auto max-w-seite px-5 pt-6 pb-12 lg:px-8 lg:pt-8 lg:pb-16">
        <h2 id="warum-scharpf" className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Nicht irgendein Handwerk.<br />Nicht irgendein Betrieb.
        </h2>
        <span className="mx-auto mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <div className="mt-6 grid overflow-hidden bg-foreground text-background lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
            {KAPITEL.map((item, index) => (
              <img key={item.label} src={item.image} alt={index === active ? item.alt : ""} aria-hidden={index !== active} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`} />
            ))}
            {BILDBESCHRIFTUNGEN[active] && (
              <p className="absolute left-4 top-4 z-10 max-w-[calc(100%-2rem)] rounded-md bg-foreground/80 px-3 py-2 text-sm font-semibold text-background sm:text-base">
                {BILDBESCHRIFTUNGEN[active]}
              </p>
            )}
          </div>
          <div className="flex min-w-0 flex-col p-6 text-left sm:p-10">
            <div id="scharpf-kapitel" role="tabpanel" aria-labelledby={`scharpf-kapitel-${active}`} className="flex-1">
              <div key={active} className="animate-in fade-in duration-500 motion-reduce:animate-none">
                <p className="font-display text-2xl font-bold text-primary">{String(active + 1).padStart(2, "0")} / 07</p>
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
        <div role="tablist" aria-label="Sieben Gründe für E. Scharpf" className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-4 xl:grid-cols-7">
          {KAPITEL.map((item, index) => (
            <Button key={item.label} id={`scharpf-kapitel-${index}`} role="tab" aria-selected={active === index} aria-controls="scharpf-kapitel" variant={active === index ? "default" : "outline"} className="h-auto min-h-16 min-w-0 flex-col gap-1 whitespace-normal px-2 py-3" onClick={() => setActive(index)}>
              <span className="font-bold">{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}