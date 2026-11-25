import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/refund-policy">): Promise<Metadata> {
  return legalMetadata(params, "refund", "/refund-policy");
}

export default function Page({ params }: PageProps<"/[locale]/refund-policy">) {
  return <LegalPage params={params} docKey="refund" />;
}
