import Link from "next/link";
import type { Metadata } from "next";
import { Download, Globe, KeyRound, LifeBuoy } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site, whatsappLink } from "@/lib/site";
import { IconWell, PhoneFrame } from "@/components/ui";
import { appScreens } from "@/components/visuals";
import { StoreBadges } from "@/components/StoreBadges";
import { QrCode } from "@/components/QrCode";
import { WhatsAppLink } from "@/components/layout/WhatsAppButton";
import { WhatsAppIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]/download">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.download, "/download");
}

export default async function DownloadPage({ params }: PageProps<"/[locale]/download">) {
  const { locale, t } = await getT(params);
  const d = t.download;
  const p = (path: string) => `/${locale}${path}`;
  const whatsapp = whatsappLink(t.common.whatsappMessage);
  const startIcons = [Download, KeyRound, Globe];

  return (
    <>
      <section className="glow border-b border-line/60">
        <div className="container-x grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="eyebrow">{d.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{d.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{d.subtitle}</p>

            <div className="mt-8">
              <StoreBadges
                playUrl={site.playStoreUrl}
                appleUrl={site.appStoreUrl}
                labels={d}
                location="download_page"
                fallback={
                  <div className="max-w-xl rounded-2xl border border-line bg-surface p-5">
                    <p className="text-fg/90">{d.notLive}</p>
                    {whatsapp ? (
                      <WhatsAppLink href={whatsapp} location="download_page" className="btn btn-outline btn-sm mt-4">
                        <WhatsAppIcon className="size-4.5 text-whatsapp" />
                        {t.common.chatOnWhatsApp}
                      </WhatsAppLink>
                    ) : null}
                  </div>
                }
              />
            </div>

            {/* QR code for desktop visitors */}
            <div className="mt-8 hidden max-w-md items-center gap-5 rounded-3xl border border-line bg-surface p-5 md:flex">
              <QrCode value={`${site.url}/get-app`} label={d.qrAlt} className="size-32 shrink-0" />
              <div>
                <p className="text-lg font-bold">{d.qrTitle}</p>
                <p className="mt-1 text-muted">{d.qrText}</p>
              </div>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[290px]">
            <PhoneFrame src="/screens/home.webp" alt={t.home.hero.phoneAlt} preload sizes="290px" />
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">{d.startTitle}</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {d.start.map((step, i) => (
            <li key={step.title} className="card p-7">
              <IconWell icon={startIcons[i]} />
              <h3 className="mt-4 text-xl font-bold">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{d.screensTitle}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {appScreens.slice(0, 6).map((s) => (
              <li key={s.src}>
                <figure>
                  <PhoneFrame src={s.src} alt={t.screenCaptions[s.caption]} sizes="(min-width: 1024px) 190px, 45vw" />
                  <figcaption className="mt-3 text-center text-sm text-muted">{t.screenCaptions[s.caption]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="card flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:justify-center sm:text-left">
          <LifeBuoy className="size-8 text-brand" aria-hidden="true" />
          <p className="text-lg font-semibold">{d.helpText}</p>
          <Link href={p("/support")} className="btn btn-secondary btn-sm">
            {d.helpCta}
          </Link>
        </div>
      </section>
    </>
  );
}
