import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { KARRIERE_STELLENGRUPPEN, offeneStellen } from "./karriere-stellen";

describe("Verfügbarkeit der Stellen", () => {
  const stellen = KARRIERE_STELLENGRUPPEN.flatMap(gruppe => [...gruppe.stellen]);
  test("Dachdecker-Ausbildung bleibt nicht verfügbar", () => {
    assert.equal(stellen.find(stelle => stelle.to === "/karriere/dachdecker-ausbildung")?.verfuegbar, false);
  });
  test("Bauhelfer wird nicht angeboten", () => {
    const paths: readonly string[] = stellen.map(stelle => stelle.to);
    assert.equal(paths.includes("/karriere/bauhelfer"), false);
  });
  test("Klempner-Ausbildung ist verfügbar", () => {
    assert.equal(stellen.find(stelle => stelle.to === "/karriere/klempner-ausbildung")?.verfuegbar, true);
  });
  test("Klempner erhält dieselben Stellenstufen wie die anderen Gewerke", () => {
    const klempner = KARRIERE_STELLENGRUPPEN.find(gruppe => gruppe.titel === "Klempner");
    assert.deepEqual(klempner?.stellen.map(stelle => stelle.to), [
      "/karriere/klempner-ausbildung",
      "/karriere/klempner",
      "/karriere/klempner-vorarbeiter",
      "/karriere/klempnermeister",
    ]);
  });
  test("Gezählt werden nur verfügbare Stellen", () => {
    const anzahl = Object.fromEntries(KARRIERE_STELLENGRUPPEN.map(gruppe => [gruppe.titel, offeneStellen(gruppe)]));
    assert.deepEqual(anzahl, { Zimmerer: 4, Klempner: 4, Dachdecker: 3 });
  });
});
