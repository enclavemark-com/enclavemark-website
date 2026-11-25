import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  return legalMetadata(params, "terms", "/terms");
}

export default function Page({ params }: PageProps<"/[locale]/terms">) {
  return <LegalPage params={params} docKey="terms" />;
}
