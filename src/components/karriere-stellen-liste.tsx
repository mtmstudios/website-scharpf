import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BewerbungsButton } from "@/components/bewerbungs-modal";
import { KARRIERE_STELLENGRUPPEN, offeneStellen } from "@/lib/karriere-stellen";

type Grafik = (typeof KARRIERE_STELLENGRUPPEN)[number]["grafik"];

/** Schlichte Strichgrafik je Gewerk: Dachstuhl, Dachkonstruktion, Dachrinne. */
function GewerkGrafik({ art }: { art: Grafik }) {
  const common = { fill: "none", stroke: "currentColor", strokeLinejoin: "miter" as const };
  return (
    <svg viewBox="0 0 300 140" className="mt-8 w-full max-w-sm text-holz" aria-hidden="true">
      {art === "zimmerer" && (
        <g {...common} strokeWidth={14}>
          <polyline points="15,120 150,22 285,120" />
          <polyline points="55,120 150,52 245,120" />
          <line x1="150" y1="58" x2="150" y2="132" />
        </g>
      )}
      {art === "dachdecker" && (
        <g {...common} strokeWidth={10}>
          <polyline points="10,128 150,28 290,128" />
          <line x1="86" y1="68" x2="214" y2="68" />
          <line x1="48" y1="98" x2="252" y2="98" />
          <line x1="70" y1="85" x2="70" y2="128" />
          <line x1="112" y1="55" x2="112" y2="128" />
          <line x1="188" y1="55" x2="188" y2="128" />
          <line x1="230" y1="85" x2="230" y2="128" />
        </g>
      )}
      {art === "klempner" && (
        <g {...common} strokeWidth={12}>
          <path d="M40,14 V78 Q40,124 88,124 H262 V8" />
          <line x1="40" y1="36" x2="262" y2="36" />
          <line x1="132" y1="36" x2="132" y2="124" />
          <line x1="192" y1="36" x2="192" y2="124" />
        </g>
      )}
    </svg>
  );
}

export function KarriereStellenListe() {
  return (
    <div className="mx-auto mt-10 max-w-6xl text-left">
      {KARRIERE_STELLENGRUPPEN.map((gruppe, i) => (
        <div key={gruppe.titel} className="grid gap-8 border-t border-border py-10 md:grid-cols-2 md:gap-12 lg:py-12">
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">
              {String(i + 1).padStart(2, "0")} / {offeneStellen(gruppe)} Stellen
            </p>
            <h4 className="mt-3 font-display text-[1.75rem] leading-tight font-bold text-foreground sm:text-[2.25rem]">{gruppe.titel}</h4>
            <GewerkGrafik art={gruppe.grafik} />
          </div>
          <ul className="min-w-0 divide-y divide-border" aria-label={`Stellen ${gruppe.titel}`}>
            {gruppe.stellen.map((stelle, j) => (
              <li key={stelle.to}>
                {stelle.verfuegbar ? (
                  <Link
                    to={stelle.to}
                    className={`group flex items-center justify-between gap-4 py-6 text-[1.125rem] transition-colors hover:text-primary sm:text-[1.25rem] ${j === 0 ? "text-primary" : "text-foreground"}`}
                  >
                    <span className="min-w-0">{stelle.titel}</span>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <div className="flex items-center justify-between gap-4 py-6 text-[1.125rem] text-muted-foreground opacity-70 sm:text-[1.25rem]">
                    <span className="min-w-0">{stelle.titel}</span>
                    <span className="shrink-0 text-sm">Aktuell keine Ausbildung</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t border-border pt-10">
          <div className="rounded-md bg-holz-dunkel p-6 text-holz-dunkel-foreground sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">Weitere Möglichkeiten</p>
            <h4 className="mt-3 font-display text-[1.5rem] leading-tight font-bold sm:text-[1.875rem]">Auch abseits der klassischen Wege.</h4>
            <div className="mt-6 border-t border-holz-dunkel-foreground/20">
              <BewerbungsButton className="flex w-full justify-between rounded-none border-0 bg-transparent px-0 py-6 text-left text-[1.125rem] font-normal text-holz-dunkel-foreground hover:bg-transparent hover:text-primary hover:shadow-none sm:text-[1.25rem] [&_svg]:text-primary">
                Initiativbewerbung
              </BewerbungsButton>
            </div>
          </div>
      </div>
    </div>
  );
}
