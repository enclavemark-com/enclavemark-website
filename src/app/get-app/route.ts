import { NextResponse } from "next/server";
import { site } from "@/lib/site";

/**
 * Smart download link used by the QR code: sends iPhones to the App Store and Android phones
 * to Google Play when those listings are live, otherwise to the Download page.
 */
export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const isApple = /iPhone|iPad|iPod|Macintosh.*Mobile/i.test(ua);
  const isAndroid = /Android/i.test(ua);

  let target = site.appStoreUrl && isApple ? site.appStoreUrl : site.playStoreUrl && isAndroid ? site.playStoreUrl : "";
  if (!target) target = new URL("/en/download", request.url).toString();
  return NextResponse.redirect(target, 302);
}
