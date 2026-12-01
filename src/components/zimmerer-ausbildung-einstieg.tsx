import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, GraduationCap, MapPin } from "lucide-react";
import { BewerbungsButton } from "@/components/bewerbungs-modal";
import simonVideo from "@/assets/simon-azubi-zimmerer.mp4.asset.json";
import simonPoster from "@/assets/simon-azubi-zimmerer-poster.jpg.asset.json";
import vorstellungVideo from "@/assets/vorstellung-scharpf.mp4.asset.json";
import vorstellungPoster from "@/assets/vorstellung-scharpf-poster.jpg.asset.json";

const KAPITEL = [
  {
    titel: "Das erwartet dich bei uns",
    punkte: [
      "Du lernst, wie Holzkonstruktionen entstehen und montiert werden.",
      "Du arbeitest mit traditionellen Werkzeugen und modernen Maschinen.",
      "Du begleitest unterschiedliche Bauprojekte in der Region.",
      "Du übernimmst Schritt für Schritt eigene Aufgaben.",
    ],
  },
  {
    titel: "Das bringst du mit",
    punkte: [
      "Interesse am Handwerk und am Werkstoff Holz.",
      "Handwerkliches Geschick und räumliches Vorstellungsvermögen.",
      "Freude an der Arbeit im Team.",
      "Zuverlässigkeit, Neugier und Lust, Neues zu lernen.",
    ],
  },
  {
    titel: "Darauf kannst du dich freuen",
    punkte: [
      "Ein eigener Ausbildungsleiter, der dich begleitet.",
      "Eine Gemeinschaft mit bis zu acht Azubis.",
      "Eigene Azubiprojekte und Einblicke in unsere drei Gewerke.",
      "Eine 4,5-Tage-Woche und weitere attraktive Benefits.",
    ],
  },
] as const;

export function ZimmererAusbildungEinstieg() {
  return (
    <section className="bg-muted py-10 text-foreground sm:py-14">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link to="/karriere" hash="offene-stellen" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Zurück zu den offenen Stellen
        </Link>
        <p className="mt-8 text-sm font-bold uppercase text-primary">Zimmerer / Ausbildung</p>
        <h1 className="mt-4 font-sans text-[1.75rem] leading-tight tracking-normal sm:text-[2.25rem]">Ausbildung zum Zimmerer (m/w/d)</h1>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2"><MapPin className="size-5 text-primary" aria-hidden="true" /> Esslingen</span>
          <span className="inline-flex items-center gap-2"><GraduationCap className="size-5 text-primary" aria-hidden="true" /> Ausbildung</span>
        </div>
        <BewerbungsButton className="mt-6 rounded-full px-6">Jetzt bewerben</BewerbungsButton>
        <img src="/fotos/scharpf_karriere_zimmermann_ausbildung.jpg" alt="Auszubildender beim Anreißen eines Sparrens" className="mt-8 aspect-[3/1] w-full rounded-md object-cover" />
        <div className="py-8">
          <h2 className="font-sans text-[1.375rem] tracking-normal sm:text-[1.5rem]">Dein Einstieg ins Handwerk.</h2>
          <p className="mt-3 text-base leading-relaxed">Du möchtest mit Holz arbeiten, im Team etwas aufbauen und am Ende des Tages sehen, was du geschafft hast? Bei uns lernst du das Zimmererhandwerk von Grund auf – in der Werkhalle, auf der Baustelle und bei außergewöhnlichen Bauprojekten.</p>
        </div>
        {KAPITEL.map((kapitel, index) => (
          <div key={kapitel.titel} className="border-t border-border py-8">
            <h2 className="flex items-baseline gap-4 font-sans text-[1.25rem] tracking-normal sm:text-[1.375rem]">
              <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>{kapitel.titel}
            </h2>
            <ul className="mt-6 space-y-4">
              {kapitel.punkte.map((punkt) => (
                <li key={punkt} className="flex gap-3 text-base"><Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /><span>{punkt}</span></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="border-t border-border pt-7">
          <div className="rounded-md bg-primary p-6 text-primary-foreground sm:p-7">
            <p className="text-sm uppercase">Dein nächster Schritt</p>
            <h2 className="mt-4 font-sans text-[1.5rem] tracking-normal sm:text-[1.75rem]">Lernen wir uns kennen.</h2>
            <p className="mt-4 text-base">Bewirb dich unkompliziert über unser Bewerbungsformular. Wir melden uns schnell bei dir zurück.</p>
            <BewerbungsButton className="mt-5 rounded-full border-background bg-background px-6 text-foreground hover:bg-background/90">Jetzt bewerben</BewerbungsButton>
          </div>
          <div className="mt-5 text-center">
            <BewerbungsButton className="h-auto whitespace-normal border-0 bg-transparent p-0 font-normal text-foreground hover:bg-transparent hover:text-primary">Noch unsicher? Lerne uns bei einem Pktikum kennen.</BewerbungsButton>
          </div>
        </div>
        <div className="mx-auto mt-10 grid w-full max-w-sm gap-6 sm:max-w-none sm:grid-cols-2">
          {[
            { src: simonVideo.url, poster: simonPoster.url, label: "Video: Simon, Azubi bei E. Scharpf" },
            { src: vorstellungVideo.url, poster: vorstellungPoster.url, label: "Video: Vorstellung E. Scharpf" },
          ].map((video) => (
            <video
              key={video.src}
              controls
              playsInline
              preload="none"
              poster={video.poster}
              width={720}
              height={1280}
              aria-label={video.label}
              className="aspect-[9/16] w-full rounded-md bg-foreground object-cover"
            >
              <source src={video.src} type="video/mp4" />
            </video>
          ))}
        </div>
      </div>
    </section>
  );
}