import { z } from "zod";

export const applicationSchema = z.object({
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
  email: z.string().trim().min(1, "Bitte gib deine E-Mail-Adresse ein.").email("Bitte gib eine gültige E-Mail-Adresse ein.").max(255),
  location: z.string().trim().max(120),
  message: z.string().trim().max(1000, "Bitte kürze deine Nachricht auf maximal 1000 Zeichen."),
});