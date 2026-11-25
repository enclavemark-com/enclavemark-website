import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[locale]/advertising-policy">): Promise<Metadata> {
  return legalMetadata(params, "adPolicy", "/advertising-policy");
}

export default function Page({ params }: PageProps<"/[locale]/advertising-policy">) {
  return <LegalPage params={params} docKey="adPolicy" />;
}
