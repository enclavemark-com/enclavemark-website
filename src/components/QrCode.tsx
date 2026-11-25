import QRCode from "qrcode";

/** Server-rendered QR code (inline SVG, no image request). */
export async function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0b1016", light: "#ffffff" },
  });
  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-2xl bg-white p-3 [&>svg]:h-full [&>svg]:w-full ${className ?? ""}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
