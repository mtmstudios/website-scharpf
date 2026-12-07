import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { applicationSchema } from "./bewerbung-schema";

const application = {
  position: "Zimmerer",
  license: "Ja",
  availability: "8–12 Uhr",
  name: "Max Mustermann",
  phone: "0711 123456",
  email: "max@beispiel.de",
  location: "Esslingen",
  message: "",
};

describe("Pflichtfelder der Bewerbung", () => {
  test("E-Mail ist verpflichtend und muss gültig sein", () => {
    assert.equal(applicationSchema.safeParse(application).success, true);
    for (const email of ["", "   ", "ungueltig"]) {
      assert.equal(applicationSchema.safeParse({ ...application, email }).success, false);
    }
  });
  test("Wohnort darf leer bleiben", () => {
    assert.equal(applicationSchema.safeParse({ ...application, location: "" }).success, true);
  });
});