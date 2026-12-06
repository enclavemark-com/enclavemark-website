import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * Founding team shown on the About page (Our team).
 *
 * To add or change someone: put their photo in assets/team-originals, add a crop line in
 * scripts/prepare-team.mjs and run `node scripts/prepare-team.mjs`. Then add them here.
 * `role` is a key of about.roles in the language files, so titles are translated; add the
 * new title there too. A short `bio` (English) is optional and shows under the role.
 */
export type TeamMember = {
  name: string;
  role: keyof Dictionary["about"]["roles"];
  photo: string;
  bio?: string;
};

export const team: TeamMember[] = [
  { name: "Devansh Sankritya", role: "ceo", photo: "/team/devansh-sankritya.webp" },
  { name: "Harsh Raj", role: "cso", photo: "/team/harsh-raj.webp" },
  { name: "Jishnu Khargarhia", role: "cto", photo: "/team/jishnu-khargarhia.webp" },
  { name: "Varnayu Attree", role: "sales", photo: "/team/varnayu-attree.webp" },
  { name: "Shiven Kumar", role: "associate", photo: "/team/shiven-kumar.webp" },
];
