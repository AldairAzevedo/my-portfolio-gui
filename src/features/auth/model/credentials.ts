import { z } from "zod";

/** The messages are keys of `signIn.validation` in the catalogs. */
export const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "emailRequired")
    .pipe(z.email("emailInvalid")),
  password: z.string().min(1, "passwordRequired"),
});

export type Credentials = z.infer<typeof credentialsSchema>;

const VALIDATION_KEYS = [
  "emailRequired",
  "emailInvalid",
  "passwordRequired",
] as const;

export type ValidationKey = (typeof VALIDATION_KEYS)[number];

export const isValidationKey = (key?: string): key is ValidationKey =>
  VALIDATION_KEYS.some(known => known === key);
