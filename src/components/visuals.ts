import {
  Building2,
  CakeSlice,
  Droplets,
  Dumbbell,
  GraduationCap,
  Hammer,
  IndianRupee,
  MessagesSquare,
  PartyPopper,
  PawPrint,
  Scissors,
  ShieldCheck,
  Soup,
  SprayCan,
  WashingMachine,
  Zap,
} from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Tone } from "./ui";

type ModuleId = Dictionary["modules"][number]["id"];
type RoleId = Dictionary["roles"][number]["id"];
export type ServiceKey = keyof Dictionary["serviceCategories"];

// Keys match the module ids in the dictionaries (gate, finance, operations, experience)
export const moduleVisuals: Record<ModuleId, { icon: typeof ShieldCheck; tone: Tone; screen: string }> = {
  gate: { icon: ShieldCheck, tone: "success", screen: "/screens/visitors.webp" },
  finance: { icon: IndianRupee, tone: "brand", screen: "/screens/expenses.webp" },
  operations: { icon: Building2, tone: "violet", screen: "/screens/amenity.webp" },
  experience: { icon: MessagesSquare, tone: "amber", screen: "/screens/complaint.webp" },
};

// Keys match the role ids (committee, resident, visitor, guard).
// TODO: replace the guard screenshot with a screen from the guard app once available.
export const roleScreens: Record<RoleId, string> = {
  committee: "/screens/home-more.webp",
  resident: "/screens/home.webp",
  visitor: "/screens/visitors.webp",
  guard: "/screens/parking.webp",
};

export const serviceIcons: Record<ServiceKey, typeof ShieldCheck> = {
  tutors: GraduationCap,
  bakers: CakeSlice,
  tiffin: Soup,
  plumbers: Droplets,
  electricians: Zap,
  carpenters: Hammer,
  cleaning: SprayCan,
  appliance: WashingMachine,
  beauty: Scissors,
  fitness: Dumbbell,
  petcare: PawPrint,
  decor: PartyPopper,
};

/** Screenshots used by the carousel and Download page, keyed to their caption. */
export const appScreens = [
  { src: "/screens/home.webp", caption: "home" },
  { src: "/screens/visitors.webp", caption: "visitors" },
  { src: "/screens/payments.webp", caption: "payments" },
  { src: "/screens/expenses.webp", caption: "expenses" },
  { src: "/screens/amenity.webp", caption: "amenity" },
  { src: "/screens/complaint.webp", caption: "complaint" },
  { src: "/screens/services.webp", caption: "services" },
  { src: "/screens/community.webp", caption: "community" },
  { src: "/screens/buy-sell.webp", caption: "buySell" },
  { src: "/screens/requests.webp", caption: "requests" },
  { src: "/screens/parking.webp", caption: "parking" },
  { src: "/screens/home-more.webp", caption: "more" },
] as const satisfies readonly { src: string; caption: keyof Dictionary["screenCaptions"] }[];
