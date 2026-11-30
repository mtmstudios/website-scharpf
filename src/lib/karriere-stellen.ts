export const KARRIERE_STELLENGRUPPEN = [
  {
    titel: "Zimmerer", grafik: "zimmerer",
    stellen: [
      { titel: "Ausbildung (m/w/d)", to: "/karriere/zimmermann-ausbildung", verfuegbar: true },
      { titel: "Geselle (m/w/d)", to: "/karriere/zimmerer", verfuegbar: true },
      { titel: "Vorarbeiter (m/w/d)", to: "/karriere/zimmerer-vorarbeiter", verfuegbar: true },
      { titel: "Meister (m/w/d)", to: "/karriere/zimmerermeister", verfuegbar: true },
    ],
  },
  {
    titel: "Klempner", grafik: "klempner",
    stellen: [
      { titel: "Ausbildung (m/w/d)", to: "/karriere/klempner-ausbildung", verfuegbar: true },
      { titel: "Geselle (m/w/d)", to: "/karriere/klempner", verfuegbar: true },
      { titel: "Vorarbeiter (m/w/d)", to: "/karriere/klempner-vorarbeiter", verfuegbar: true },
      { titel: "Meister (m/w/d)", to: "/karriere/klempnermeister", verfuegbar: true },
    ],
  },
  {
    titel: "Dachdecker", grafik: "dachdecker",
    stellen: [
      { titel: "Ausbildung (m/w/d)", to: "/karriere/dachdecker-ausbildung", verfuegbar: false },
      { titel: "Geselle (m/w/d)", to: "/karriere/dachdecker", verfuegbar: true },
      { titel: "Vorarbeiter (m/w/d)", to: "/karriere/dachdecker-vorarbeiter", verfuegbar: true },
      { titel: "Meister (m/w/d)", to: "/karriere/dachdeckermeister", verfuegbar: true },
    ],
  },
] as const;

/** Anzahl der Stellen einer Gruppe, die aktuell angeboten werden. */
export function offeneStellen(gruppe: (typeof KARRIERE_STELLENGRUPPEN)[number]): number {
  return gruppe.stellen.filter((stelle) => stelle.verfuegbar).length;
}
