/**
 * Founding team shown on the About page.
 *
 * Content to be supplied by Devansh (brief section 9: team photos and short bios).
 * Add one entry per person and put photos in /public/team (square, at least 400x400).
 * While this list is empty the About page shows a short "coming soon" note instead.
 *
 * Example:
 * { name: "Full Name", role: "Founder & CEO", bio: "One or two sentences.", photo: "/team/full-name.webp" }
 */
export type TeamMember = { name: string; role: string; bio?: string; photo?: string };

export const team: TeamMember[] = [];
