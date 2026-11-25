import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy-policy">): Promise<Metadata> {
  return legalMetadata(params, "privacy", "/privacy-policy");
}

export default function Page({ params }: PageProps<"/[locale]/privacy-policy">) {
  return <LegalPage params={params} docKey="privacy" />;
}
