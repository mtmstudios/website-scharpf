import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, Check, X } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/submit-lead";
import { Honeypot } from "@/components/honeypot";
import { cn } from "@/lib/utils";

const BERUFE = ["Zimmerer", "Dachdecker", "Klempner", "Ausbildung", "Praktikum", "Etwas anderes"] as const;
const FUEHRERSCHEIN = ["Ja", "Nein"] as const;
const ERREICHBARKEIT = ["8–12 Uhr", "14–17 Uhr", "17–19 Uhr"] as const;
const SCHRITTE = 3;

const applicationSchema = z.object({
  position: z.string().trim().min(1, "Bitte wähle einen Beruf aus.").max(80),
  license: z.string().trim().min(1, "Bitte wähle Ja oder Nein.").max(10),
  availability: z.string().trim().min(1, "Bitte wähle eine Uhrzeit aus.").max(30),
  name: z.string().trim().min(2, "Bitte gib deinen Namen ein.").max(100),
  phone: z
    .string()
    .trim()
    .min(5, "Bitte gib deine Telefonnummer ein.")
    .max(30)
    .regex(/^[0-9+\-\s()/]+$/, "Bitte gib eine gültige Telefonnummer ein."),
  email: z
    .string()
    .trim()
    .max(255)
    .refine((value) => value.length === 0 || z.string().email().safeParse(value).success, {
      message: "Bitte gib eine gültige E-Mail-Adresse ein.",
    }),
  location: z.string().trim().min(2, "Bitte gib deinen Wohnort oder deine PLZ ein.").max(120),
  message: z.string().trim().max(1000, "Bitte kürze deine Nachricht auf maximal 1000 Zeichen."),
});

const stepOneSchema = applicationSchema.pick({ position: true });
const stepTwoSchema = applicationSchema.pick({ license: true, availability: true });

type ApplicationForm = z.infer<typeof applicationSchema>;
type ApplicationErrors = Partial<Record<keyof ApplicationForm | "privacy", string>>;
type Step = 1 | 2 | 3;

const initialForm: ApplicationForm = {
  position: "",
  license: "",
  availability: "",
  name: "",
  phone: "",
  email: "",
  location: "",
  message: "",
};

const inputClass =
  "h-12 w-full rounded-full border border-border bg-background px-5 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const weiterClass =
  "h-14 w-full rounded-full bg-primary text-lg font-normal text-primary-foreground hover:bg-primary/90";

function firstErrors(error: z.ZodError) {
  const flattened = error.flatten().fieldErrors as Record<string, string[] | undefined>;
  return Object.fromEntries(
    Object.entries(flattened).map(([key, value]) => [key, value?.[0] ?? "Bitte prüfe diese Angabe."]),
  ) as ApplicationErrors;
}

function Auswahl({
  frage,
  optionen,
  wert,
  onWahl,
  fehler,
}: {
  frage: string;
  optionen: readonly string[];
  wert: string;
  onWahl: (wert: string) => void;
  fehler: string | undefined;
}) {
  return (
    <div role="radiogroup" aria-label={frage}>
      <p className="font-display text-xl text-foreground sm:text-2xl">
        {frage} <span className="text-primary">*</span>
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {optionen.map((option) => {
          const selected = wert === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onWahl(option)}
              className={cn(
                "flex min-h-13 items-center gap-4 rounded-full border px-5 py-3 text-left text-base text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selected ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/70",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
                  selected ? "border-primary" : "border-border",
                )}
              >
                {selected ? <span className="size-3 rounded-full bg-primary" /> : null}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      <FieldError message={fehler} />
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-primary">{message}</p>;
}

export function BewerbungsButton({
  children = "Jetzt bewerben",
  variant = "solid",
  className,
}: {
  children?: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<ApplicationForm>(initialForm);
  const [privacy, setPrivacy] = useState(false);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const progress = Math.round((step / SCHRITTE) * 100);

  function updateField<Key extends keyof ApplicationForm>(key: Key, value: ApplicationForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function resetModal() {
    setStep(1);
    setForm(initialForm);
    setPrivacy(false);
    setErrors({});
    setSending(false);
    setSent(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) return;
    resetModal();
  }

  function nextStep() {
    const parsed = (step === 1 ? stepOneSchema : stepTwoSchema).safeParse(form);
    if (!parsed.success) {
      setErrors(firstErrors(parsed.error));
      return;
    }
    setErrors({});
    setStep(step === 1 ? 2 : 3);
  }

  async function submitApplication(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== 3) {
      nextStep();
      return;
    }
    const parsed = applicationSchema.safeParse(form);
    const found: ApplicationErrors = parsed.success ? {} : firstErrors(parsed.error);
    if (!privacy) found.privacy = "Bitte stimme der Datenschutzerklärung zu.";
    if (!parsed.success || !privacy) {
      setErrors(found);
      if (found.position) setStep(1);
      else if (found.license || found.availability) setStep(2);
      return;
    }

    setSending(true);
    try {
      await submitLead("bewerbung", {
        name: parsed.data.name,
        telefon: parsed.data.phone,
        email: parsed.data.email,
        leistung: "Karriere",
        stelle: parsed.data.position,
        fuehrerschein: parsed.data.license,
        erreichbarkeit: parsed.data.availability,
        wohnort: parsed.data.location,
        nachricht: parsed.data.message,
      });
      setSent(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Trigger asChild>
        <Button
          type="button"
          className={cn(
            "inline-flex rounded-full px-7 py-3.5 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "h-auto min-h-12",
            variant === "solid"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              : "border border-primary-foreground/80 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-foreground",
            className,
          )}
        >
          {children}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-background p-6 shadow-lg outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:p-7">
          <DialogPrimitive.Close className="absolute right-5 top-6 rounded-full p-1 text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Bewerbungsformular schließen">
            <X aria-hidden="true" className="size-4" />
          </DialogPrimitive.Close>

          {sent ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check aria-hidden="true" className="size-7" />
              </div>
              <DialogPrimitive.Title className="mt-5 font-display text-2xl font-bold text-foreground">
                Bewerbung ist angekommen.
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-3 text-base leading-relaxed text-muted-foreground">
                Danke dir – wir melden uns schnellstmöglich persönlich bei dir.
              </DialogPrimitive.Description>
              <DialogPrimitive.Close asChild>
                <Button type="button" className="mt-7 rounded-full bg-primary px-7 text-primary-foreground hover:bg-primary/90">
                  Schließen
                </Button>
              </DialogPrimitive.Close>
            </div>
          ) : (
            <form onSubmit={submitApplication} noValidate>
              <Honeypot />
              <DialogPrimitive.Title className="sr-only">Bewerbungsformular</DialogPrimitive.Title>
              <DialogPrimitive.Description className="sr-only">
                Kurzbewerbung bei E. Scharpf in drei Schritten. Schritt {step} von {SCHRITTE}.
              </DialogPrimitive.Description>
              <div
                className="mr-10 h-7 overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-label="Fortschritt"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div
                  className="flex h-full items-center justify-end rounded-full bg-primary pr-3 text-sm font-semibold text-primary-foreground transition-all duration-300"
                  style={{ width: `${progress}%` }}
                >
                  {progress} %
                </div>
              </div>

              {step === 1 ? (
                <div className="mt-6 space-y-7">
                  <Auswahl
                    frage="Für welchen Beruf interessierst du dich?"
                    optionen={BERUFE}
                    wert={form.position}
                    onWahl={(wert) => updateField("position", wert)}
                    fehler={errors.position}
                  />
                  <Button type="button" onClick={nextStep} className={weiterClass}>
                    Weiter
                    <ArrowRight aria-hidden="true" className="size-5" />
                  </Button>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="mt-6 space-y-7">
                  <Auswahl
                    frage="Hast du einen Führerschein?"
                    optionen={FUEHRERSCHEIN}
                    wert={form.license}
                    onWahl={(wert) => updateField("license", wert)}
                    fehler={errors.license}
                  />
                  <Auswahl
                    frage="Wann bist du am besten erreichbar?"
                    optionen={ERREICHBARKEIT}
                    wert={form.availability}
                    onWahl={(wert) => updateField("availability", wert)}
                    fehler={errors.availability}
                  />
                  <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="h-14 rounded-full px-8 text-lg font-normal">
                      Zurück
                    </Button>
                    <Button type="button" onClick={nextStep} className={weiterClass}>
                      Weiter
                      <ArrowRight aria-hidden="true" className="size-5" />
                    </Button>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="mt-6 space-y-4">
                  <p className="font-display text-xl text-foreground sm:text-2xl">Wie erreichen wir dich?</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-semibold text-foreground" htmlFor="bewerbung-name">Name *</label>
                      <input
                        id="bewerbung-name"
                        value={form.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        className={cn(inputClass, errors.name && "border-primary")}
                        placeholder="Max Mustermann"
                        autoComplete="name"
                      />
                      <FieldError message={errors.name} />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold text-foreground" htmlFor="bewerbung-phone">Telefon *</label>
                      <input
                        id="bewerbung-phone"
                        value={form.phone}
                        onChange={(event) => updateField("phone", event.target.value)}
                        className={cn(inputClass, errors.phone && "border-primary")}
                        placeholder="0711 / 123 456"
                        autoComplete="tel"
                        inputMode="tel"
                      />
                      <FieldError message={errors.phone} />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold text-foreground" htmlFor="bewerbung-email">E-Mail (optional)</label>
                      <input
                        id="bewerbung-email"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        className={cn(inputClass, errors.email && "border-primary")}
                        placeholder="max@beispiel.de"
                        autoComplete="email"
                        inputMode="email"
                      />
                      <FieldError message={errors.email} />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold text-foreground" htmlFor="bewerbung-location">Wohnort / PLZ *</label>
                      <input
                        id="bewerbung-location"
                        value={form.location}
                        onChange={(event) => updateField("location", event.target.value)}
                        className={cn(inputClass, errors.location && "border-primary")}
                        placeholder="73730 Esslingen"
                        autoComplete="postal-code"
                      />
                      <FieldError message={errors.location} />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-foreground" htmlFor="bewerbung-message">Was sollten wir noch wissen?</label>
                    <textarea
                      id="bewerbung-message"
                      value={form.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      className="min-h-24 w-full rounded-3xl border border-border bg-background px-5 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Kurz und formlos reicht vollkommen."
                    />
                    <FieldError message={errors.message} />
                  </div>

                  <label className="flex items-start gap-3 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={privacy}
                      onChange={(event) => {
                        setPrivacy(event.target.checked);
                        setErrors((current) => {
                          const next = { ...current };
                          delete next.privacy;
                          return next;
                        });
                      }}
                      className="mt-1 size-4 shrink-0 accent-primary"
                    />
                    <span>Ich stimme der Verarbeitung meiner Angaben zur Kontaktaufnahme zu. *</span>
                  </label>
                  <FieldError message={errors.privacy} />

                  <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="h-14 rounded-full px-8 text-lg font-normal">
                      Zurück
                    </Button>
                    <Button type="submit" disabled={sending} className={weiterClass}>
                      {sending ? "Wird gesendet …" : "Bewerbung absenden"}
                      <ArrowRight aria-hidden="true" className="size-5" />
                    </Button>
                  </div>
                </div>
              ) : null}
            </form>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}