import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/partner-terms">): Promise<Metadata> {
  return legalMetadata(params, "partnerTerms", "/partner-terms");
}

export default function Page({ params }: PageProps<"/[locale]/partner-terms">) {
  return <LegalPage params={params} docKey="partnerTerms" />;
}
