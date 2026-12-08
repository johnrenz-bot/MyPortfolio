import { CERTIFICATIONS } from "./certifications";

/**
 * Flat string list kept for legacy components.
 * Canonical certificate source is `CERTIFICATIONS` in `data/certifications.ts`.
 */
export const CERTIFICATES: string[] = CERTIFICATIONS.map((certificate) =>
  [certificate.title, certificate.issuer, certificate.date].filter(Boolean).join(" — "),
);
