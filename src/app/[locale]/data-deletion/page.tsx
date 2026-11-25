import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/data-deletion">): Promise<Metadata> {
  return legalMetadata(params, "deletion", "/data-deletion");
}

export default function Page({ params }: PageProps<"/[locale]/data-deletion">) {
  return <LegalPage params={params} docKey="deletion" />;
}
