import { Bike, CalendarDays, Coffee, GraduationCap, Hammer, Landmark, MapPin, ShieldCheck, Truck, Users } from "lucide-react";

const VORTEILE = [
  { icon: CalendarDays, title: "4,5-Tage-Woche", text: " – freitags startet dein Wochenende bereits um 12:30 Uhr." },
  { icon: Users, title: "Gemeinsame Teamevents", text: " – vom Go-Kart-Rennen über Wanderwochenenden in den Bergen bis zum gemeinsamen Grillen." },
  { icon: GraduationCap, title: "Individuelle Weiterbildung", text: " – von Produktschulungen bei VELUX bis zu fachlichen Weiterbildungen." },
  { icon: Hammer, title: "Professionelle Ausstattung", text: " mit hochwertigen Werkzeugen, modernen Arbeitsmitteln und kostenloser Arbeitskleidung." },
  { icon: Truck, title: "Moderner Fuhrpark", text: " mit gut ausgestatteten Fahrzeugen für deine Einsätze auf der Baustelle." },
  { icon: Bike, title: "Flexible Mobilität", text: " – du hast die Wahl zwischen JobRad und Deutschlandticket." },
  { icon: ShieldCheck, title: "Betriebliche Altersvorsorge", text: " für deine zusätzliche finanzielle Absicherung im Alter." },
  { icon: Coffee, title: "Kaffee & Wasser", text: " – morgens kannst du dich mit Kaffee versorgen und bekommst kostenlos Wasser gestellt." },
  { icon: Landmark, title: "Spannende Projekte:", text: " Du arbeitest an einzigartigen Gebäuden, die im Stadtbild sichtbar sind, und gestaltest das Stadtbild mit." },
  { icon: MapPin, title: "Wir sind im Großraum Esslingen sehr aktiv, mit Baustellen aus der Region.", text: " Deine Werke siehst du auch in Zukunft in deinem Alltag." },
] as const;

export function KarriereVorteile() {
  return (
    <section aria-labelledby="karriere-vorteile" className="bg-background">
      <div className="mx-auto max-w-seite px-5 pt-6 pb-12 lg:px-8 lg:pt-8 lg:pb-16">
        <h2 id="karriere-vorteile" className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
          Darauf kannst du dich bei uns freuen
        </h2>
        <span className="mx-auto mt-4 block h-1 w-24 bg-primary" aria-hidden="true" />
        <ul className="mt-6 divide-y divide-primary-foreground/40 bg-primary px-5 text-left text-primary-foreground sm:px-8">
          {VORTEILE.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 py-6 sm:gap-6 sm:py-8">
              <Icon aria-hidden="true" className="h-8 w-8 shrink-0" strokeWidth={1.8} />
              <p className="min-w-0 text-lg leading-relaxed">
                <strong className="font-bold">{title}</strong>{text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}